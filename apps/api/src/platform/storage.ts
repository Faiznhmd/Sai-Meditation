import {S3Client,PutObjectCommand,GetObjectCommand} from '@aws-sdk/client-s3';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const localRoot=resolve(process.env.STORAGE_DIR || '.storage');
function client(){return new S3Client({region:process.env.S3_REGION || 'auto',endpoint:process.env.S3_ENDPOINT,forcePathStyle:true});}
export async function putFile(key:string,body:Buffer,mime:string){if(!/^[a-f0-9-]+$/.test(key))throw new Error('Invalid storage key');if(process.env.S3_BUCKET){await client().send(new PutObjectCommand({Bucket:process.env.S3_BUCKET,Key:key,Body:body,ContentType:mime}));return;}await mkdir(localRoot,{recursive:true});await writeFile(resolve(localRoot,key),body,{mode:0o600});}
export async function getFile(key:string){if(!/^[a-f0-9-]+$/.test(key))throw new Error('Invalid storage key');if(process.env.S3_BUCKET){const r=await client().send(new GetObjectCommand({Bucket:process.env.S3_BUCKET,Key:key}));return Buffer.from(await r.Body!.transformToByteArray());}return readFile(resolve(localRoot,key));}
