import nodemailer from 'nodemailer';
import {mkdir,writeFile} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
export async function sendMail(to:string,subject:string,text:string){
 if(process.env.SMTP_URL){await nodemailer.createTransport(process.env.SMTP_URL).sendMail({from:process.env.MAIL_FROM,to,subject,text});return;}
 if(process.env.NODE_ENV==='production')throw new Error('SMTP must be configured for production email.');
 await mkdir('.mailbox',{recursive:true});await writeFile(`.mailbox/${randomUUID()}.json`,JSON.stringify({to,subject,text},null,2),{mode:0o600});
}
