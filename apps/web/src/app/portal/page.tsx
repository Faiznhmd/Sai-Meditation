'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type User = { id:string;name:string;email:string;role:string };
type Overview = { cohorts:number;learners:number;notifications:Array<{id:string;title:string;body:string;readAt:string|null}> };

export default function PortalPage() {
  const [user,setUser]=useState<User|null>(null);
  const [overview,setOverview]=useState<Overview|null>(null);
  const [bookings,setBookings]=useState<Array<{id:string;name:string;email:string;childAge:number;program:string;preferredAt:string;mode:string;status:string;note:string}>>([]);
  const [enquiries,setEnquiries]=useState<Array<{id:string;name:string;email:string;category:string;message:string;status:string}>>([]);
  const [error,setError]=useState('');
  const [loading,setLoading]=useState(true);

  useEffect(()=>{let active=true;async function load(){try{const me=await fetch('/api/auth/me');if(me.status===401){if(active)setUser(null);return;}if(!me.ok)throw new Error('Unable to load your account.');const meBody=await me.json();if(!active)return;setUser(meBody.user);  const [overviewRes,bookingsRes,enquiriesRes]=await Promise.all([fetch('/api/portal/overview'),fetch('/api/manage/bookings'),fetch('/api/manage/enquiries')]);if(overviewRes.ok)setOverview(await overviewRes.json());if(bookingsRes.ok){const body=await bookingsRes.json();setBookings(Array.isArray(body)?body:body.items||[]);}if(enquiriesRes.ok){const body=await enquiriesRes.json();setEnquiries(Array.isArray(body)?body:body.items||[]);} }catch(caught){if(active)setError(caught instanceof Error?caught.message:'Unable to load the portal.');}finally{if(active)setLoading(false);}}load();return()=>{active=false};},[]);

  async function updateBooking(id:string,status:string){
    const preferred=bookings.find(b=>b.id===id);
    const response=await fetch(`/api/manage/bookings/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status,confirmedAt:['CONFIRMED','RESCHEDULED'].includes(status)?preferred?.preferredAt:null,note:preferred?.note||''})});
    if(response.ok)setBookings(items=>items.map(item=>item.id===id?{...item,status}:item));else setError('Unable to update the booking.');
  }

  async function updateEnquiry(id:string,status:string){
    const response=await fetch(`/api/manage/enquiries/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status})});
    if(response.ok)setEnquiries(items=>items.map(item=>item.id===id?{...item,status}:item));else setError('Unable to update the enquiry.');
  }

  if(loading)return <section className="section-wrap"><p role="status">Loading portal…</p></section>;
  if(!user)return <section className="section-wrap auth-layout"><div className="auth-intro"><p className="eyebrow">SECURE PORTAL</p><h1>Sign in to continue.</h1></div><div className="auth-card"><p>Account access is required for learner, cohort and administration modules.</p><Link className="button maroon" href="/login">Go to sign in</Link></div></section>;
  const staff=['FOUNDER','PROGRAM_DIRECTOR','OPERATIONS','MARKETING','TRAINER','ASSISTANT','PARTNER'].includes(user.role);

  return <section className="section-wrap portal"><div className="section-heading"><p className="eyebrow">VDKS BRAIN GYM PORTAL</p><h1>Welcome, {user.name}</h1><p className="section-description">{user.role.replace('_',' ')}</p></div>{error&&<p className="form-error" role="alert">{error}</p>}<div className="portal-stats">{overview&&<><article><span>Cohorts</span><strong>{overview.cohorts}</strong></article><article><span>Learners</span><strong>{overview.learners}</strong></article><article><span>Notifications</span><strong>{overview.notifications.length}</strong></article></>}</div>{staff&&<><div className="portal-grid"><article><h2>Discovery bookings</h2>{bookings.length?bookings.map(b=><div className="portal-record" key={b.id}><strong>{b.name}</strong><p>{b.email} · Age {b.childAge} · {b.program}<br/>Status: {b.status}</p><select aria-label={`Booking status for ${b.name}`} value={b.status} onChange={e=>updateBooking(b.id,e.target.value)}><option>REQUESTED</option><option>CONFIRMED</option><option>RESCHEDULED</option><option>CANCELLED</option><option>COMPLETED</option></select></div>):<p>No booking requests.</p>}</article><article><h2>Enquiries</h2>{enquiries.length?enquiries.map(e=><div className="portal-record" key={e.id}><strong>{e.name}</strong><p>{e.category} · {e.email}<br/>{e.message}</p><select aria-label={`Enquiry status for ${e.name}`} value={e.status} onChange={event=>updateEnquiry(e.id,event.target.value)}><option>OPEN</option><option>IN_REVIEW</option><option>CONTACTED</option><option>CLOSED</option></select></div>):<p>No enquiries.</p>}</article></div><p className="fine-print">Management records use existing role permissions. Sensitive learner and cohort tools remain in the API until role-specific workflows are enabled.</p></>}</section>;
}
