'use client';
import { useEffect, useState } from 'react';

export default function Nav() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const handler = () => {
      const sections = ['home', 'people', 'policy', 'possibilities', 'play'];
      const y = window.scrollY + window.innerHeight * 0.3;
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const steps = [
    { id: 'people', label: '01 People' },
    { id: 'policy', label: '02 Policy' },
    { id: 'possibilities', label: '03 Possibilities' },
    { id: 'play', label: '04 Play' },
  ];

  return (
    <nav className="nav">
      <div className="nav-row">
        <a href="#home" className="nav-brand">IDGS</a>
        <div className="nav-steps">
          {steps.map(s => (
            <a key={s.id} href={`#${s.id}`} style={{ color: active === s.id ? 'var(--ink)' : undefined }}>{s.label}</a>
          ))}
        </div>
        <a href="/membership" className="nav-cta">Become A Member</a>
      </div>
    </nav>
  );
}
