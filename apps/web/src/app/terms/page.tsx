import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Terms and Conditions', description: 'Terms for Sai Meditation and VDK Science Brain Gym services.' };
export default function TermsPage() {
  return <><section className="page-hero"><p className="eyebrow">SERVICE TERMS</p><h1>Terms and Conditions</h1></section><section className="section-wrap prose"><h2>Discovery sessions</h2><p>A submitted discovery-session request is not a confirmed appointment. Availability, scheduling and services remain subject to administrator approval.</p><h2>Program information</h2><p>Educational aims and provider-reported results are subject to the evidence and consent status shown in the content review. Outcomes vary and are not guaranteed.</p><h2>Refunds and cancellations</h2><p>Any refund or cancellation terms must be confirmed before enrolment and are not stated on this website until approved.</p></section></>;
}
