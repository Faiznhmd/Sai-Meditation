'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';

export function EnrolmentForm() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setMessage('');
    setError('');
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(data.get('name') || ''),
          email: String(data.get('email') || ''),
          category: 'ENROLMENT',
          message: `Child age: ${data.get('age')}\nPreferred program: ${data.get('program')}\nNotes: ${data.get('message') || ''}`,
          consent: data.get('consent') === 'on',
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to submit the enrolment enquiry.');
      setMessage('Enrolment enquiry received. An administrator will respond before any enrolment is confirmed.');
      form.reset();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to submit the enrolment enquiry.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <label>Parent or guardian name<input name="name" type="text" minLength={2} maxLength={80} autoComplete="name" required /></label>
      <label>Email address<input name="email" type="email" maxLength={254} autoComplete="email" required /></label>
      <label>Child&apos;s age<input name="age" type="number" min="6" max="19" required /></label>
      <label>Preferred program<select name="program" required defaultValue=""><option value="" disabled>Select a pathway</option><option value="Brain Sprouts">Brain Sprouts — Ages 6–8</option><option value="Brain Explorers">Brain Explorers — Ages 9–11</option><option value="Brain Strategists">Brain Strategists — Ages 12–14</option><option value="Brain Optimizers">Brain Optimizers — Ages 15–16</option></select></label>
      <label>Additional information<textarea name="message" maxLength={2000} rows={4} /></label>
      <label className="consent"><input type="checkbox" name="consent" required />I consent to contact regarding this enrolment enquiry.</label>
      <p className="form-policy">See how we look after your details in our <Link href="/privacy">Privacy Policy</Link>.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      {message && <p className="form-success" role="status">{message}</p>}
      <button className="button saffron" type="submit" disabled={pending}>{pending ? 'Submitting...' : 'Submit enrolment enquiry'}</button>
    </form>
  );
}
