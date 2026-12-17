import type { Metadata } from 'next';
import { AuthForm } from '@/components/AuthForm';
import { Lotus } from '@/components/Brand';
export const metadata:Metadata={title:'Your account',robots:{index:false,follow:true}};
export default function Login(){return <section className="section-wrap auth-layout"><div className="auth-intro"><Lotus/><p className="eyebrow">WELCOME TO SAI MEDITATION</p><h1>A mindful beginning.<br/><em>A shared journey.</em></h1><p>A space for parents and guardians to begin.</p></div><AuthForm/></section>;}
