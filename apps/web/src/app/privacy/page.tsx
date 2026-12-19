import type { Metadata } from 'next';
import Link from 'next/link';

const privacyEmail = 'hemantshastree@gmail.com';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'What Sai Meditation and VDK Science Brain Gym collect, why, where it is stored and the choices you have.' };

/* Every statement here describes what the website and portal actually do. Update it when the forms, storage or providers change. */
const collected = [
  { title: 'Discovery session request', text: 'Parent or guardian name, email, phone number, the child’s age, preferred program, preferred date and time, and whether you would like to meet online or in person.' },
  { title: 'Enrolment enquiry', text: 'Parent or guardian name, email, the child’s age, preferred program and anything you add in the message.' },
  { title: 'Partnership enquiry', text: 'Contact name, email, organisation, partner type, location and any details you add.' },
  { title: 'Parent account', text: 'Name, email and password. Passwords are stored only in scrambled (hashed) form, so nobody can read them.' },
  { title: 'Enrolled learners', text: 'The child’s name and date of birth, your consent choices, attendance, home practice, progress notes, assessments and certificates.' },
];

const sections = [
  { id: 'collect', title: 'What we collect' },
  { id: 'use', title: 'How we use it' },
  { id: 'children', title: 'Children’s information' },
  { id: 'photos', title: 'Photos and media' },
  { id: 'certificates', title: 'Certificate verification' },
  { id: 'cookies', title: 'Cookies' },
  { id: 'storage', title: 'Storage and security' },
  { id: 'keeping', title: 'How long we keep it' },
  { id: 'choices', title: 'Your choices' },
  { id: 'changes', title: 'Changes' },
  { id: 'contact', title: 'Contact' },
];

export default function PrivacyPage() {
  return <>
    <section className="page-hero"><p className="eyebrow">YOUR INFORMATION</p><h1>Privacy Policy</h1><p>What we ask for, why we ask for it, and the choices you have. Last updated 19 December 2026.</p></section>
    <div className="section-wrap policy">
      <nav className="policy-nav" aria-label="Privacy policy sections"><ul>{sections.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}</ul></nav>
      <div className="policy-body">
        <p className="policy-lead">Sai Meditation runs VDK Science Brain Gym, a program of Veda Dao Kami Science. This policy covers our website and portal. We collect what you choose to give us through a form or an account, and the basic technical details needed to run the site.</p>

        <section id="collect"><h2>What we collect</h2><dl>{collected.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl></section>

        <section id="use"><h2>How we use it</h2>
          <p>We use your information to reply to you, arrange discovery sessions, enrol learners, run the program, track progress and issue certificates.</p>
          <p>A discovery session request is stored as a request. It becomes an appointment only when our team confirms it.</p>
        </section>

        <section id="children"><h2>Children’s information</h2>
          <p>Our programs are for children and teenagers, so a parent or guardian should fill in every form and create the account. Please do not let a child submit their details on their own.</p>
          <p>A learner’s records can be seen by their parent or guardian, and by the trainers, program partners and staff who need them to run the program.</p>
        </section>

        <section id="photos"><h2>Photos and media</h2>
          <p>We ask for separate consent before using a child’s photo or other media. Enrolling in a program does not give that consent. The photographs on this website today are stock images, not our learners.</p>
        </section>

        <section id="certificates"><h2>Certificate verification</h2>
          <p>Anyone with a certificate ID can check whether it is genuine. They see the certificate title, its status and its issue date. The learner’s name stays private unless a public name has been added to that certificate.</p>
        </section>

        <section id="cookies"><h2>Cookies</h2>
          <p>We use one cookie. It keeps you signed in to your account and expires after eight hours. This website has no advertising or analytics trackers.</p>
        </section>

        <section id="storage"><h2>Storage and security</h2>
          <p>The website runs on Vercel, and our database is hosted by Neon in Singapore. These companies process information so the service can run, including technical details such as your IP address, which also helps us block abuse. Connections are encrypted, and access to records in the portal depends on each person’s role.</p>
          <p>No online service can promise perfect security.</p>
        </section>

        <section id="keeping"><h2>How long we keep it</h2><dl>
          <div><dt>Requests and enquiries</dt><dd>While we are answering you and arranging a session or place. After that, you can ask us to delete them at any time.</dd></div>
          <div><dt>Accounts and learner records</dt><dd>While the child is taking part, and afterwards only as long as we need them for progress records, certificates or legal duties.</dd></div>
          <div><dt>Certificates</dt><dd>For as long as a certificate may need to be verified.</dd></div>
        </dl></section>

        <section id="choices"><h2>Your choices</h2>
          <p>You can ask us to show you the information we hold about you or your child, correct it, or delete it. You can also withdraw a consent you gave earlier. Some records, such as issued certificates, may need to be kept so they can still be verified.</p>
          <p>To make a request, email <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>. We may need to confirm who you are first.</p>
        </section>

        <section id="changes"><h2>Changes</h2><p>If this policy changes, we will update this page and the date at the top.</p></section>

        <section id="contact"><h2>Contact</h2><p>For any privacy question, request or complaint, write to <a href={`mailto:${privacyEmail}`}>{privacyEmail}</a>. To talk about our programs, use the <Link href="/contact">contact page</Link>.</p></section>
      </div>
    </div>
  </>;
}
