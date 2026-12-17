import type { Metadata } from 'next';
import { SourceContent } from '@/components/Content';
import { BookingForm } from '@/components/BookingForm';
export const metadata: Metadata = {title:'Contact & discovery session'};
export default function Contact(){return <><section className="page-hero"><p className="eyebrow">LET’S BEGIN WITH A CONVERSATION</p><h1>A thoughtful first step.</h1><p>Discover the learning pathway that could fit your child.</p></section><section id="discovery" className="section-wrap contact-grid"><div><h2>Your free 70-minute discovery session</h2><SourceContent title="TAKE THE FIRST STEP"/><p className="fine-print">Session components: 30 minutes assessment, 15 minutes memory demonstration, 10 minutes recommendation and 15 minutes questions.</p></div><aside className="contact-card"><p className="eyebrow">SESSION REQUEST</p><h3>Request a discovery session</h3><BookingForm/></aside></section></>;}
