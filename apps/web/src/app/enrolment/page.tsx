import type { Metadata } from 'next';
import { EnrolmentForm } from '@/components/EnrolmentForm';
import { ClaimNote } from '@/components/Content';

export const metadata: Metadata = {
  title: 'Enrolment enquiry',
  description: 'Submit an enquiry for a VDK Science Brain Gym learning pathway.',
};

export default function EnrolmentPage() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">INVEST IN LASTING SKILLS</p>
        <h1>Enrolment enquiry</h1>
        <p>Tell us which age-specific pathway may fit your child. This is an enquiry, not a confirmed seat or payment.</p>
      </section>
      <section className="section-wrap contact-grid">
        <div>
          <h2>Choose a starting point</h2>
          <div className="enrolment-paths">
            <article><span>6–8</span><h3>Brain Sprouts</h3><p>Foundation habits, memory and focus games, curiosity.</p></article>
            <article><span>9–11</span><h3>Brain Explorers</h3><p>School application, team skills and middle-school readiness.</p></article>
            <article><span>12–14</span><h3>Brain Strategists</h3><p>Academic systems, exam preparation and leadership.</p></article>
            <article><span>15–16</span><h3>Brain Optimizers</h3><p>Career mapping, competitive preparation and mentorship.</p></article>
          </div>
          <ClaimNote>Age ranges and the existing Little Warriors/Young Champions groups require final mapping. Submitting an enquiry does not reserve a cohort place.</ClaimNote>
        </div>
        <aside className="contact-card">
          <p className="eyebrow">ENROLMENT REQUEST</p>
          <h3>Start a conversation</h3>
          <EnrolmentForm />
        </aside>
      </section>
    </>
  );
}
