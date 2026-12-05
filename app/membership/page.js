'use client';
import { useState } from 'react';
import Nav from '../../components/Nav';

export default function MembershipPage() {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    setErr('');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    data.district_interest = data.district_interest ? data.district_interest.split(',').map(s => s.trim()).filter(Boolean) : [];
    const res = await fetch('/api/membership', { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } });
    if (res.ok) setSent(true); else setErr('Could not send — try again shortly.');
  }

  return (
    <main>
      <Nav />
      <section className="page" style={{ paddingTop: 120 }}>
        <h1 style={{ marginBottom: 16 }}>Become A Member</h1>
        <p style={{ color: 'var(--ink-60)', maxWidth: 560 }}>
          Membership of the Indian Digital Gaming Society is extended to institutions, companies, individuals and students advancing Indian digital gaming. Applications are reviewed by the Secretariat.
        </p>
        {sent ? (
          <div className="form" style={{ paddingTop: 40 }}>
            <h3>Received</h3>
            <p>Your application is with the Secretariat. You will hear back by email once it has been reviewed.</p>
          </div>
        ) : (
          <form className="form" onSubmit={submit}>
            <div className="form-field"><label>Full Name</label><input name="full_name" required /></div>
            <div className="form-field"><label>Email</label><input name="email" type="email" required /></div>
            <div className="form-field"><label>Membership Tier</label>
              <select name="tier" required defaultValue="individual">
                <option value="institutional">Institutional</option>
                <option value="corporate">Corporate</option>
                <option value="individual">Individual</option>
                <option value="student">Student</option>
              </select>
            </div>
            <div className="form-field"><label>Organisation</label><input name="organisation" required /></div>
            <div className="form-field"><label>Role / Title</label><input name="role_title" /></div>
            <div className="form-field"><label>City</label><input name="city" required /></div>
            <div className="form-field"><label>Districts Of Interest (comma separated: people, policy, possibilities, play)</label><input name="district_interest" placeholder="people, policy" /></div>
            <div className="form-field"><label>Why Join IDGS</label><textarea name="motivation" maxLength={800} /></div>
            {err && <p style={{ color: 'var(--people)' }}>{err}</p>}
            <button type="submit" className="btn-primary">Submit Application</button>
          </form>
        )}
      </section>
    </main>
  );
}
