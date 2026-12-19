'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';

export function BookingForm() {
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
    const preferredAt = String(data.get('preferredAt') || '');
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: String(data.get('name') || ''),
          email: String(data.get('email') || ''),
          phone: String(data.get('phone') || ''),
          childAge: Number(data.get('childAge')),
          program: String(data.get('program')),
          preferredAt: preferredAt ? new Date(preferredAt).toISOString() : '',
          mode: String(data.get('mode')),
          consent: data.get('consent') === 'on',
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to submit the booking request.');
      setMessage(result.message || 'Request received. This is not a confirmed appointment.');
      form.reset();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to submit the booking request.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="booking-form" onSubmit={submit}>
      <label>Parent or guardian name
        <input name="name" type="text" minLength={2} maxLength={80} autoComplete="name" required />
      </label>
      <label>Email address
        <input name="email" type="email" maxLength={254} autoComplete="email" required />
      </label>
      <label>Phone number
        <input name="phone" type="tel" minLength={7} maxLength={25} autoComplete="tel" required />
      </label>
      <label>Child&apos;s age
        <input name="childAge" type="number" min="6" max="17" inputMode="numeric" required />
      </label>
      <label>Preferred program
        <select name="program" required defaultValue="">
          <option value="" disabled>Select a program</option>
          <option value="LW">Little Warriors</option>
          <option value="YC">Young Champions</option>
        </select>
      </label>
      <label>Preferred date and time
        <input name="preferredAt" type="datetime-local" required />
      </label>
      <fieldset>
        <legend>Preferred mode</legend>
        <label><input type="radio" name="mode" value="ONLINE" required /> Online</label>
        <label><input type="radio" name="mode" value="IN_PERSON" /> In person</label>
      </fieldset>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        I consent to the use of these details to respond to this discovery-session request.
      </label>
      <p className="form-policy">See how we look after your details in our <Link href="/privacy">Privacy Policy</Link>.</p>
      {error && <p className="form-error" role="alert">{error}</p>}
      {message && <p className="form-success" role="status">{message}</p>}
      <button className="button saffron" type="submit" disabled={pending}>
        {pending ? 'Submitting...' : 'Book free discovery session'}
      </button>
      <small className="fine-print">Submitting a request does not confirm an appointment.</small>
    </form>
  );
}
