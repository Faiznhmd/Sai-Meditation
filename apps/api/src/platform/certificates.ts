import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';
import type {Certificate} from '../generated/prisma/client.js';
export async function certificatePdf(certificate:Certificate){
 const snapshot=certificate.snapshot as {title:string;body:string;borderColor:string;program:string};
 const doc=new PDFDocument({size:'A4',layout:'landscape',margin:45});const chunks:Buffer[]=[];const done=new Promise<Buffer>((resolve,reject)=>{doc.on('data',c=>chunks.push(c));doc.on('end',()=>resolve(Buffer.concat(chunks)));doc.on('error',reject);});
 doc.rect(0,0,842,595).fill('#FFF9EF');doc.lineWidth(3).rect(22,22,798,551).stroke(snapshot.borderColor || '#782B32');
 doc.fillColor('#30251F').font('Times-Roman').fontSize(25).text('Veda Dao Kami Science',45,58,{align:'center'});doc.font('Helvetica').fontSize(12).text('VDKS BRAIN GYM',45,96,{align:'center'});
 ['#C4A052','#E88A24','#7C4DA0','#FFFFFF'].forEach((color,i)=>{const a=i*Math.PI/2;doc.circle(421+Math.cos(a)*24,155+Math.sin(a)*24,8).fillAndStroke(color,'#C4A052');});
 doc.fillColor('#782B32').font('Times-Bold').fontSize(30).text(snapshot.title,45,205,{align:'center'});doc.font('Times-Roman').fontSize(28).text(certificate.recipientName,45,265,{align:'center'});doc.font('Helvetica').fontSize(12).fillColor('#30251F').text(snapshot.body,100,315,{width:640,align:'center'});doc.text('A Veda Dao Kami Science Program',45,375,{align:'center'});
 doc.fontSize(10).text('Founder, Veda Dao Kami Science',65,465).text('Certified Brain Coach',400,465);doc.moveTo(65,455).lineTo(280,455).stroke().moveTo(400,455).lineTo(600,455).stroke();doc.fontSize(8).text(certificate.id,65,515).text(`Issued ${certificate.issuedAt.toISOString().slice(0,10)}`,65,530);
 const url=`${process.env.VERIFICATION_URL || 'https://www.vedadaokamiscience.com/verify'}?id=${encodeURIComponent(certificate.id)}`;doc.image(await QRCode.toBuffer(url),700,455,{width:78});doc.end();return done;
}
