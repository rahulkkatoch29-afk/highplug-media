import { X } from 'lucide-react';

const MOTION_PILLARS = [
  {
    pillar: '01. Motion That Opens the Page',
    studied: 'Family, Rejouice, Max Milkin, Money in Check',
    applied:
      'GSAP curtain preloader with live counter + masked Split-Text hero choreography + ambient floating studio plates that stay gently alive after landing.',
  },
  {
    pillar: '02. Motion That Holds the Background',
    studied: 'Stripe, Deriva, Marble, Format',
    applied:
      'A 60fps HTML5 Canvas signal-wave & warm vermilion/marigold gradient field running calmly behind the copy without competing for attention.',
  },
  {
    pillar: '03. Motion That Tells the Story',
    studied: 'Locomotive Dynasty, Still / Form, Igloo Inc, Paaspop',
    applied:
      'Lenis butter-smooth scroll synced with GSAP ScrollTrigger pinning and transitioning our 3-chapter Indian Growth Engine stage.',
  },
  {
    pillar: '04. Motion That Reacts to You',
    studied: 'Josh Comeau, Agent Card, Cuberto, Osmo',
    applied:
      'Context-aware custom studio cursor, 3D cursor-tilting reel frame, magnetic hover feedback, and Web Audio API tactile studio clicks.',
  },
  {
    pillar: '05. Motion That IS the Site',
    studied: 'Bruno Simon, Active Theory, The Whoopsies',
    applied:
      'Our playable Clipping Lab where visitors slice Indian music videos, podcasts, and cafe shoots into 9:16 viral cuts backed by a live Express API.',
  },
];

export default function MotionStudyModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Top 20 Animated Websites Motion Study">
      <div className="modal-sheet" style={{ maxWidth: 680 }}>
        <div className="modal-header">
          <div>
            <div className="eyebrow">ARCHITECTURE BLUEPRINT</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginTop: 4 }}>
              What the Top 20 Best Animated Sites Have in Common
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close blueprint"
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: '1px solid var(--hairline)',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ color: 'var(--ivory-muted)', fontSize: '0.92rem', marginBottom: 18, lineHeight: 1.6 }}>
          Great motion is never decoration — every top-scoring GSAP / Awwwards site pairs{' '}
          <strong style={{ color: 'var(--ivory)' }}>GSAP + ScrollTrigger + Lenis</strong> with a
          clear job for every animation. Here is how all 5 common patterns power HIGHPLUG Media:
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {MOTION_PILLARS.map((item) => (
            <div
              key={item.pillar}
              style={{
                padding: 16,
                borderRadius: 14,
                border: '1px solid var(--hairline)',
                background: 'var(--bg-carbon)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <strong style={{ fontFamily: 'var(--font-display)', color: 'var(--marigold)' }}>
                  {item.pillar}
                </strong>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ivory-dim)' }}>
                  Studied: {item.studied}
                </span>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--ivory-muted)', marginTop: 6, lineHeight: 1.55 }}>
                {item.applied}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
