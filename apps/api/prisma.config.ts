import 'dotenv/config';
import { defineConfig } from 'prisma/config';
// Migrations need a direct (unpooled) connection; Neon's Vercel integration provides it as DATABASE_URL_UNPOOLED.
export default defineConfig({ schema: 'prisma/schema.prisma', migrations: { path: 'prisma/migrations' }, datasource: { url: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL || 'postgresql://sai:sai_local_only@localhost:5432/sai' } });
