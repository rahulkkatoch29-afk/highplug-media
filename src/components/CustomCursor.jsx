import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    document.body.classList.add('custom-cursor-active');
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const target = { x: pos.x, y: pos.y };
    let rafId = 0;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      const hovered = e.target?.closest?.('[data-cursor]');
      setLabel(hovered ? hovered.getAttribute('data-cursor') || '' : '');
    };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      cursorEl.style.left = `${pos.x}px`;
      cursorEl.style.top = `${pos.y}px`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={cursorRef} className={`studio-cursor ${label ? 'is-labeled' : ''}`} aria-hidden="true">
      <span className="studio-cursor__label">{label}</span>
    </div>
  );
}
