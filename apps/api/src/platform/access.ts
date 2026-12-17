import { z } from 'zod';
import type { Role, PrismaClient } from '../generated/prisma/client.js';
export type Actor = {id:string;name:string;email:string;role:Role;partnerId:string|null;disabled:boolean};
export const staff:Role[]=['FOUNDER','PROGRAM_DIRECTOR','OPERATIONS'];
export const editorial:Role[]=[...staff,'MARKETING'];
export const delivery:Role[]=[...staff,'TRAINER','ASSISTANT'];
export class HttpError extends Error {constructor(public status:number,message:string){super(message);}}
export function allow(actor:Actor,roles:Role[]){if(!roles.includes(actor.role))throw new HttpError(403,'You do not have permission for this action.');}
export function cohortScope(actor:Actor){if(staff.includes(actor.role))return {};if(actor.role==='PARTNER')return {partnerId:actor.partnerId || '__none__'};if(actor.role==='TRAINER')return {trainerId:actor.id};if(actor.role==='ASSISTANT')return {assistantId:actor.id};return {enrolments:{some:{learner:{parentId:actor.id}}}};}
export async function cohortAccess(db:PrismaClient,actor:Actor,id:string){const cohort=await db.cohort.findFirst({where:{id,...cohortScope(actor)},include:{program:true}});if(!cohort)throw new HttpError(404,'Cohort not found.');return cohort;}
export async function enrolmentAccess(db:PrismaClient,actor:Actor,id:string){const item=await db.enrolment.findFirst({where:{id,...(staff.includes(actor.role)?{}:['TRAINER','ASSISTANT','PARTNER'].includes(actor.role)?{cohort:cohortScope(actor)}:{learner:{parentId:actor.id}})},include:{learner:true,cohort:{include:{program:true}}}});if(!item)throw new HttpError(404,'Enrolment not found.');return item;}
export const id=z.string().uuid();
export const text=z.string().trim().min(1).max(5000);
export const title=z.string().trim().min(2).max(150);
export const pagination=(query:unknown)=>z.object({page:z.coerce.number().int().min(1).default(1),search:z.string().max(100).default('')}).parse(query);
export function pageArgs(page:number){return {skip:(page-1)*25,take:25};}
export async function audit(db:PrismaClient,actor:Actor,action:string,entity:string,entityId:string,details:Record<string,string|number|boolean|null>={}){await db.auditLog.create({data:{actorId:actor.id,action,entity,entityId,details}});}
