import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Certificate verification', description: 'Verify an issued Sai Meditation certificate.' };
export default async function CertificateVerificationPage({searchParams}:{searchParams:Promise<{id?:string}>}) {
  const { id }=await searchParams;
  let result: {status?:string;recipient?:string;title?:string;issuedAt?:string}|null=null;
  let error='';
  if(id){
    try{
      const response=await fetch(`${process.env.API_URL || 'http://127.0.0.1:4000'}/api/verify/${encodeURIComponent(id)}`,{cache:'no-store'});
      if(response.ok)result=await response.json();
      else error='Certificate not found or not publicly active.';
    }catch{error='Verification service is unavailable.';}
  }
  return <><section className="page-hero"><p className="eyebrow">PUBLIC RECORD</p><h1>Certificate verification</h1></section><section className="section-wrap prose"><h2>Verify a certificate</h2><form action="/certificate-verification" method="get"><label>Certificate ID<input name="id" type="text" pattern="VDK-[A-Za-z0-9-]+" required defaultValue={id||''}/></label><button className="button maroon" type="submit">Verification lookup</button></form>{error&&<p className="form-error" role="alert">{error}</p>}{result&&<div className="form-success" role="status"><strong>{result.title||'Certificate'}</strong><p>Status: {result.status}</p><p>Issued: {result.issuedAt ? new Date(result.issuedAt).toLocaleDateString('en-IN') : 'Not shown'}</p><p>Recipient: {result.recipient||'Private'}</p></div>}<p className="fine-print">Only approved certificates are publicly verifiable. Enter the full certificate ID without spaces.</p></section></>;
}
