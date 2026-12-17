import EmbeddedPostgres from '../.local-test/node_modules/embedded-postgres/dist/index.js';
import { readFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
const password=randomBytes(24).toString('hex');
const pg=new EmbeddedPostgres({databaseDir:'./.test-db',port:55432,user:'sai_test',password,persistent:true,postgresFlags:['-h','127.0.0.1'],onLog:()=>{},onError:()=>{}});
let server;
try {
 await pg.initialise();await pg.start();await pg.createDatabase('sai');
 const connectionString=`postgresql://sai_test:${password}@127.0.0.1:55432/sai`;
 const env={...process.env,DATABASE_URL:connectionString,JWT_SECRET:randomBytes(48).toString('hex'),WEB_ORIGIN:'http://localhost:3000',PORT:'4000',NODE_ENV:'test'};
 await new Promise((resolve,reject)=>{const p=spawn(process.execPath,['../../node_modules/prisma/build/index.js','migrate','deploy'],{cwd:'apps/api',env,stdio:'inherit',windowsHide:true});p.on('exit',c=>c===0?resolve():reject(new Error(`Migration failed ${c}`)));});
 server=spawn(process.execPath,['apps/api/dist/server.js'],{env,stdio:'inherit',windowsHide:true});
 for(let i=0;i<40;i++){try{if((await fetch('http://127.0.0.1:4000/api/health')).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 const request=(path,body,cookie)=>fetch(`http://127.0.0.1:4000/api/auth/${path}`,{method:body?'POST':'GET',headers:{Origin:env.WEB_ORIGIN,'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify(body)}:{})});
 const payload={name:'Integration Parent',email:'integration@example.com',password:'integration-long-passphrase'};
 const reg=await request('register',payload);assert.equal(reg.status,201);const cookie=reg.headers.get('set-cookie').split(';')[0];assert.ok((await reg.json()).user.id);
 assert.equal((await request('register',payload)).status,409);
 assert.equal((await request('me',null,cookie)).status,200);
 assert.equal((await request('logout',{},cookie)).status,204);
 assert.equal((await request('me',null,cookie)).status,401);
 assert.equal((await request('login',{email:payload.email,password:payload.password})).status,200);
 console.log('PASS: PostgreSQL migration, registration, duplicate constraint, session lookup, logout revocation and login.');
 const { chromium }=await import('@playwright/test');const browser=await chromium.launch({channel:'msedge'});
 try{const page=await browser.newPage();await page.goto('http://localhost:3000/login');await page.locator('.auth-tabs').getByRole('button',{name:'Create account'}).click();await page.getByLabel('Full name').fill('Browser Parent');await page.getByLabel('Email address').fill('browser@example.com');await page.getByLabel('Password',{exact:true}).fill(payload.password);await page.locator('form').getByRole('button',{name:'Create account'}).click();await page.getByRole('heading',{name:'Welcome, Browser Parent.'}).waitFor();await page.reload();await page.getByRole('heading',{name:'Welcome, Browser Parent.'}).waitFor();await page.getByRole('button',{name:'Sign out',exact:true}).click();await page.getByRole('heading',{name:'Welcome back.'}).waitFor();console.log('PASS: Browser registration through Next.js proxy, authenticated reload and logout with real PostgreSQL.');}finally{await browser.close();}
} finally {if(server){server.kill();await new Promise(r=>server.once('exit',r));}await pg.stop();}
