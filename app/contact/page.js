'use client';
import { useState } from 'react';
import Nav from '../../components/Nav';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');
  async function submit(e) {
    e.preventDefault();
    setErr('');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } });
    if (res.ok) setSent(true); else setErr('Could not send — try again shortly.');
  }
  return (
    <main>
      <Nav />
      <section className="page" style={{ paddingTop: 120 }}>
        <h1 style={{ marginBottom: 16 }}>Contact The Secretariat</h1>
        <p style={{ color: 'var(--ink-60)', maxWidth: 560 }}>Send the Secretariat a note. Membership queries are routed to the membership team.</p>
        {sent ? (
          <div className="form" style={{ paddingTop: 40 }}>
            <h3>Received</h3>
            <p>Thank you. The Secretariat will be in touch.</p>
          </div>
        ) : (
          <form className="form" onSubmit={submit}>
            <div className="form-field"><label>Name</label><input name="name" required /></div>
            <div className="form-field"><label>Email</label><input name="email" type="email" required /></div>
            <div className="form-field"><label>Subject</label><input name="subject" /></div>
            <div className="form-field"><label>Message</label><textarea name="message" required maxLength={2000} /></div>
            {err && <p style={{ color: 'var(--people)' }}>{err}</p>}
            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        )}
      </section>
    </main>
  );
}
