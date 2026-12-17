import fs from 'node:fs';
let css=fs.readFileSync('apps/web/src/app/globals.css','utf8');
for(const [a,b] of Object.entries({'#756a60':'#685d53','#7e6b56':'#6c5843','#8c7f70':'#706253','#a37947':'#81582e','#a3917c':'#75614b','#b38955':'#8a6035'}))css=css.replaceAll(a,b);
fs.writeFileSync('apps/web/src/app/globals.css',css);
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));delete pkg.devDependencies.effect;pkg.overrides={effect:'3.22.6'};pkg.scripts['test:e2e']='playwright test';fs.writeFileSync('package.json',JSON.stringify(pkg,null,2)+'\n');
let visual=fs.readFileSync('scripts/visual-check.mjs','utf8').replace("const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});","const context=await browser.newContext({viewport:{width:1440,height:1000},reducedMotion:'reduce'});const page=await context.newPage();");fs.writeFileSync('scripts/visual-check.mjs',visual);
