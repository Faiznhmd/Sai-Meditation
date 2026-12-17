import { app, db, env } from './instance.js';
await db.$connect();
const server = app.listen(env.PORT, '127.0.0.1', () =>
  console.log(`API listening on port ${env.PORT}`),
);
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => {
    server.close(() => {
      void db.$disconnect().then(() => process.exit(0));
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  });
