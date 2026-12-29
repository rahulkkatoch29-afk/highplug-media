import { useEffect, useRef } from 'react';

export default function AmbientCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    const mouse = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e) => {
      mouse.tx = e.clientX / Math.max(1, window.innerWidth);
      mouse.ty = e.clientY / Math.max(1, window.innerHeight);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const draw = () => {
      time += 0.008;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      // Slow organic glowing studio light fields (Stripe / Deriva inspiration)
      const g1 = ctx.createRadialGradient(
        width * (0.25 + mouse.x * 0.18),
        height * (0.25 + Math.sin(time * 0.7) * 0.08 + mouse.y * 0.12),
        10,
        width * 0.35,
        height * 0.35,
        Math.max(width, height) * 0.58
      );
      g1.addColorStop(0, 'rgba(255, 77, 41, 0.16)');
      g1.addColorStop(0.5, 'rgba(255, 77, 41, 0.04)');
      g1.addColorStop(1, 'rgba(10, 10, 12, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * (0.78 - mouse.x * 0.14),
        height * (0.65 + Math.cos(time * 0.5) * 0.1),
        10,
        width * 0.75,
        height * 0.65,
        Math.max(width, height) * 0.5
      );
      g2.addColorStop(0, 'rgba(255, 184, 0, 0.11)');
      g2.addColorStop(0.5, 'rgba(255, 184, 0, 0.025)');
      g2.addColorStop(1, 'rgba(10, 10, 12, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Subtle living audio-signal filaments drifting across the canvas
      ctx.lineWidth = 1;
      for (let line = 0; line < 3; line++) {
        ctx.beginPath();
        ctx.strokeStyle =
          line === 0
            ? 'rgba(255, 77, 41, 0.14)'
            : line === 1
            ? 'rgba(255, 184, 0, 0.09)'
            : 'rgba(244, 239, 230, 0.05)';
        const baseY = height * (0.28 + line * 0.22);
        for (let x = 0; x <= width; x += 28) {
          const wave =
            Math.sin(x * 0.004 + time * (1.2 + line * 0.3) + line) * (24 + mouse.y * 28) +
            Math.cos(x * 0.009 - time * 0.8) * 12;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
