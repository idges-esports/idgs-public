'use client';
import { useEffect, useRef } from 'react';

// Dot-particle logo scene — the landing hero.
// Particles form an IDGS wordmark and react to the cursor.
// The 3D extruded shard logo swap is tracked separately (needs Sanand's render).
export default function LogoScene() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener('resize', size);

    // Sample the word "IDGS" into dot positions.
    const sample = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const off = document.createElement('canvas');
      off.width = w; off.height = h;
      const octx = off.getContext('2d');
      octx.fillStyle = '#000';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `700 ${Math.floor(w * 0.42)}px 'Cormorant Garamond', serif`;
      octx.fillText('IDGS', w / 2, h / 2);
      const img = octx.getImageData(0, 0, w, h);
      const pts = [];
      const step = 6;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const a = img.data[(y * w + x) * 4 + 3];
          if (a > 128) pts.push({ x, y });
        }
      }
      return pts;
    };

    let dots = sample().map(p => ({
      home: { x: p.x, y: p.y },
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      vx: 0, vy: 0,
    }));

    const mouse = { x: -9999, y: -9999 };
    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseleave', onLeave);

    let raf;
    const tick = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const color = getComputedStyle(document.documentElement).getPropertyValue('--dot').trim() || '#c84a2c';
      ctx.fillStyle = color;
      for (const d of dots) {
        const dx = d.home.x - d.x;
        const dy = d.home.y - d.y;
        d.vx = d.vx * 0.86 + dx * 0.06;
        d.vy = d.vy * 0.86 + dy * 0.06;

        const mx = d.x - mouse.x, my = d.y - mouse.y;
        const md = Math.hypot(mx, my);
        if (md < 100 && md > 0) {
          const f = (1 - md / 100) * 4;
          d.vx += (mx / md) * f;
          d.vy += (my / md) * f;
        }
        d.x += d.vx;
        d.y += d.vy;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const start = setTimeout(() => {
      dots = sample().map((p, i) => ({
        home: { x: p.x, y: p.y },
        x: dots[i] ? dots[i].x : Math.random() * canvas.clientWidth,
        y: dots[i] ? dots[i].y : Math.random() * canvas.clientHeight,
        vx: 0, vy: 0,
      }));
      tick();
    }, 400);

    return () => {
      clearTimeout(start);
      cancelAnimationFrame(raf);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', size);
    };
  }, []);

  return (
    <div className="landing-stage">
      <canvas ref={ref} />
    </div>
  );
}
