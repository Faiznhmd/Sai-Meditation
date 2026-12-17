// Vercel function entry. `npm run vercel-build` compiles src/ to dist/ first;
// vercel.json rewrites every path here so Express does the routing.
export { app as default } from '../dist/instance.js';
