import express, { type ErrorRequestHandler } from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { SignJWT, jwtVerify } from 'jose';
import { z } from 'zod';
import type { PrismaClient } from './generated/prisma/client.js';
import { hashPassword, verifyPassword } from './password.js';
import { platformRouter } from './platform/router.js';
import { HttpError } from './platform/access.js';

export interface Config { secret: string; origin: string; production: boolean; trustProxy: number }
const credentials = z.object({ email: z.string().trim().toLowerCase().email().max(254), password: z.string().min(12).max(128) });
const registration = credentials.extend({ name: z.string().trim().min(2).max(80) });
const publicUser = { id: true, name: true, email: true, role:true, partnerId:true, disabled:true } as const;
const duration = 8 * 60 * 60;

export async function createApp(db: PrismaClient, config: Config) {
  const app = express();
  const key = new TextEncoder().encode(config.secret);
  const dummyHash = await hashPassword('constant-time-missing-account');
  const cookieName = config.production ? '__Host-sai_session' : 'sai_session';
  const cookieOptions = { httpOnly: true, secure: config.production, sameSite: 'lax' as const, path: '/' };
  app.disable('x-powered-by');
  app.set('trust proxy', config.trustProxy);
  app.use(helmet());
  app.use('/api', (_req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next(); });
  app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 200, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: 'Too many requests. Please try again later.' } }));
  // Strict Origin checking protects cookie-authenticated mutations from CSRF.
  app.use('/api', (req, res, next) => {
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && req.get('origin') !== config.origin) {
      res.status(403).json({ error: 'Request origin is not allowed.' }); return;
    }
    next();
  });
  app.use(express.json({ limit: '6mb' }));
  const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 15, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: 'Too many attempts. Please try again in 15 minutes.' } });
  async function readSession(req: express.Request) {
    const raw = req.headers.cookie?.split(';').map(c => c.trim()).find(c => c.startsWith(`${cookieName}=`))?.slice(cookieName.length + 1);
    if (!raw) return null;
    let payload;
    try { ({ payload } = await jwtVerify(raw, key, { algorithms: ['HS256'], issuer: 'sai-api', audience: 'sai-web' })); } catch { return null; }
    if (!payload.jti || !payload.sub) return null;
    const session = await db.session.findUnique({ where: { id: payload.jti }, include: { user: { select: publicUser } } });
    return session && !session.user.disabled && session.userId === payload.sub && session.expiresAt > new Date() ? session : null;
  }
  async function issueSession(userId: string, res: express.Response) {
    await db.session.deleteMany({ where: { userId, expiresAt: { lt: new Date() } } });
    const session = await db.session.create({ data: { userId, expiresAt: new Date(Date.now() + duration * 1000) } });
    const token = await new SignJWT({}).setProtectedHeader({ alg: 'HS256' }).setSubject(userId).setJti(session.id).setIssuer('sai-api').setAudience('sai-web').setIssuedAt().setExpirationTime(`${duration}s`).sign(key);
    res.cookie(cookieName, token, { ...cookieOptions, maxAge: duration * 1000 });
  }
  app.get('/api/health', async (_req, res) => { await db.$queryRaw`SELECT 1`; res.json({ status: 'ok' }); });
  app.post('/api/auth/register', authLimiter, async (req, res) => {
    const input = registration.safeParse(req.body);
    if (!input.success) { res.status(400).json({ error: 'Enter a name, a valid email and a password of 12–128 characters.' }); return; }
    const { name, email, password } = input.data;
    try {
      const user = await db.user.create({ data: { name, email, passwordHash: await hashPassword(password) }, select: publicUser });
      await issueSession(user.id, res);
      res.status(201).json({ user });
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002') { res.status(409).json({ error: 'An account with this email already exists. Please sign in.' }); return; }
      throw error;
    }
  });
  app.post('/api/auth/login', authLimiter, async (req, res) => {
    const input = credentials.safeParse(req.body);
    if (!input.success) { res.status(400).json({ error: 'Enter a valid email and a password of 12–128 characters.' }); return; }
    const user = await db.user.findUnique({ where: { email: input.data.email } });
    const valid = await verifyPassword(input.data.password, user?.passwordHash ?? dummyHash);
    if (!user || user.disabled || !valid) { res.status(401).json({ error: 'Email or password is incorrect.' }); return; }
    await issueSession(user.id, res);
    res.json({ user: { id: user.id, name: user.name, email: user.email,role:user.role,partnerId:user.partnerId } });
  });
  app.get('/api/auth/me', async (req, res) => {
    const session = await readSession(req);
    if (!session) { res.status(401).json({ error: 'Please sign in to continue.' }); return; }
    res.json({ user: session.user });
  });
  app.post('/api/auth/logout', async (req, res) => {
    const session = await readSession(req);
    if (session) await db.session.deleteMany({ where: { id: session.id } });
    res.clearCookie(cookieName, cookieOptions).status(204).end();
  });
  app.use(['/api/auth/forgot-password','/api/auth/reset-password','/api/bookings','/api/enquiries'],authLimiter);
  app.use('/api',platformRouter(db,readSession));
  app.use((_req, res) => { res.status(404).json({ error: 'Not found.' }); });
  const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
    if(error instanceof HttpError){res.status(error.status).json({error:error.message});return;}
    if(error instanceof z.ZodError){res.status(400).json({error:error.issues.map(i=>`${i.path.join('.')}: ${i.message}`).join('; ')});return;}
    if(error.code==='P2002'){res.status(409).json({error:'This record already exists.'});return;}
    if(error.code==='P2025'){res.status(404).json({error:'Record not found.'});return;}
    if(error.code==='P2034'){res.status(409).json({error:'Another update occurred. Please retry.'});return;}
    if (error.type === 'entity.parse.failed') { res.status(400).json({ error: 'Invalid JSON.' }); return; }
    if (error.type === 'entity.too.large') { res.status(413).json({ error: 'Request is too large.' }); return; }
    console.error('Request failed', { name: error.name, code: error.code });
    res.status(500).json({ error: 'Service temporarily unavailable. Please try again.' });
  };
  app.use(errorHandler);
  return app;
}
