import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { createApp } from './app.js';
import { hashPassword, verifyPassword } from './password.js';
import type { PrismaClient } from './generated/prisma/client.js';

const origin = 'http://localhost:3000';
function testDb() {
 const users: any[]=[]; const sessions: any[]=[]; const bookings: any[]=[];
 return {users,sessions,bookings,db:{user:{create:async({data}:any)=>{if(users.some(u=>u.email===data.email))throw {code:'P2002'};const user={id:randomUUID(),...data};users.push(user);return {id:user.id,name:user.name,email:user.email};},findUnique:async({where}:any)=>users.find(u=>u.email===where.email)||null},session:{create:async({data}:any)=>{const s={id:randomUUID(),...data};sessions.push(s);return s;},findUnique:async({where}:any)=>{const s=sessions.find(s=>s.id===where.id);if(!s)return null;const u=users.find(u=>u.id===s.userId);return {...s,user:{id:u.id,name:u.name,email:u.email}};},deleteMany:async({where}:any)=>{for(let i=sessions.length-1;i>=0;i--){const s=sessions[i];if(where.id?s.id===where.id:s.userId===where.userId&&s.expiresAt<where.expiresAt.lt)sessions.splice(i,1);}return {count:1};}},booking:{create:async({data}:any)=>{const booking={id:randomUUID(),status:'REQUESTED',...data};bookings.push(booking);return booking;}},$queryRaw:async()=>[{value:1}]} as unknown as PrismaClient};
}
const options={secret:'test-secret-with-at-least-32-random-characters',origin,production:false,trustProxy:0};
test('password hashes are salted and verify safely',async()=>{const a=await hashPassword('long-test-password');const b=await hashPassword('long-test-password');assert.notEqual(a,b);assert.ok(await verifyPassword('long-test-password',a));assert.equal(await verifyPassword('wrong-password',a),false);assert.equal(await verifyPassword('long-test-password','invalid'),false);});
test('registration, normalized duplicate email, login, current user and revocable logout',async()=>{
 const {db,users}=testDb();const app=await createApp(db,options);const payload={name:'Test Parent',email:'Parent@Example.com',password:'a-long-unique-passphrase'};
 const registration=await request(app).post('/api/auth/register').set('Origin',origin).send(payload).expect(201);
 assert.equal(registration.body.user.email,'parent@example.com');assert.equal(registration.body.user.passwordHash,undefined);assert.notEqual(users[0].passwordHash,payload.password);
 const cookies=registration.headers['set-cookie'] as unknown as string[];assert.match(cookies[0],/HttpOnly/);assert.match(cookies[0],/SameSite=Lax/);
 await request(app).post('/api/auth/register').set('Origin',origin).send({...payload,email:'parent@example.com'}).expect(409);
 await request(app).get('/api/auth/me').set('Cookie',cookies).expect(200);
 await request(app).post('/api/auth/logout').set('Origin',origin).set('Cookie',cookies).send({}).expect(204);
 await request(app).get('/api/auth/me').set('Cookie',cookies).expect(401);
 await request(app).post('/api/auth/login').set('Origin',origin).send({email:payload.email,password:'incorrect-password'}).expect(401);
 await request(app).post('/api/auth/login').set('Origin',origin).send({email:payload.email,password:payload.password}).expect(200);
});
test('validation, CSRF protection, malformed bodies and anonymous access',async()=>{const app=await createApp(testDb().db,options);
 await request(app).post('/api/auth/register').send({}).expect(403);
 await request(app).post('/api/auth/register').set('Origin','https://attacker.test').send({}).expect(403);
 await request(app).post('/api/auth/register').set('Origin',origin).send({name:'a',email:'invalid',password:'short'}).expect(400);
 await request(app).post('/api/auth/login').set('Origin',origin).set('Content-Type','application/json').send('{').expect(400);
 await request(app).post('/api/auth/login').set('Origin',origin).send({password:'x'.repeat(7*1024*1024)}).expect(413);
 await request(app).get('/api/auth/me').expect(401);
 await request(app).get('/api/auth/me').set('Cookie','sai_session=tampered').expect(401);
});
test('expired sessions are rejected and production cookies are secure',async()=>{const {db,sessions}=testDb();const app=await createApp(db,{...options,production:true});const r=await request(app).post('/api/auth/register').set('Origin',origin).send({name:'Test Parent',email:'secure@example.com',password:'a-long-unique-passphrase'}).expect(201);const cookies=r.headers['set-cookie'] as unknown as string[];assert.match(cookies[0],/__Host-sai_session=/);assert.match(cookies[0],/Secure/);sessions[0].expiresAt=new Date(0);await request(app).get('/api/auth/me').set('Cookie',cookies).expect(401);});
test('repeated authentication attempts are limited',async()=>{const app=await createApp(testDb().db,options);for(let i=0;i<15;i++)await request(app).post('/api/auth/login').set('Origin',origin).send({}).expect(400);await request(app).post('/api/auth/login').set('Origin',origin).send({}).expect(429);});

test('discovery booking stores an unconfirmed request',async()=>{
 const {db,bookings}=testDb();
 const app=await createApp(db,options);
 const response=await request(app).post('/api/bookings').set('Origin',origin).send({
  name:'Test Parent',email:'parent@example.com',phone:'+91 9876543210',childAge:12,
  program:'LW',preferredAt:new Date(Date.now()+86400000).toISOString(),mode:'ONLINE',consent:true
 }).expect(201);
 assert.equal(response.body.status,'REQUESTED');
 assert.equal(bookings.length,1);
 assert.equal(bookings[0].status,'REQUESTED');
 assert.equal(bookings[0].consent,true);
});
