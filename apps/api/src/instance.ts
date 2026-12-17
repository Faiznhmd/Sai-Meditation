import { PrismaClient } from './generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { z } from 'zod';
import { createApp } from './app.js';

// Shared by the local server (server.ts) and the Vercel function (api/index.js).
export const env = z
  .object({
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z
      .string()
      .min(32)
      .refine((s) => !s.startsWith('replace-'), 'Replace the example secret'),
    WEB_ORIGIN: z.string().url(),
    NODE_ENV: z
      .enum(['development', 'production', 'test'])
      .default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(4000),
    TRUST_PROXY_HOPS: z.coerce.number().int().min(0).default(0),
  })
  .parse(process.env);
if (env.NODE_ENV === 'production' && !env.WEB_ORIGIN.startsWith('https://'))
  throw new Error('Production requires an HTTPS web origin');
export const db = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: env.DATABASE_URL,
    connectionTimeoutMillis: 5000,
  }),
});
export const app = await createApp(db, {
  secret: env.JWT_SECRET,
  origin: env.WEB_ORIGIN,
  production: env.NODE_ENV === 'production',
  trustProxy: env.TRUST_PROXY_HOPS,
});
