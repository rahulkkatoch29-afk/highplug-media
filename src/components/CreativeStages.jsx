import { useEffect, useState } from 'react';
import { Disc3, MapPin, Mic, Radio, Scissors, Sparkles } from 'lucide-react';

/**
 * 1. HERO INTERACTIVE LIVE REEL DECK (Replaces AI image in Hero)
 * Real-time kinetic Hinglish hook captions, live audio waveform, city pod nodes & interactive beat toggle
 */
export function HeroMotionDeck({ onToggleBeat }) {
  const HOOKS = [
    { time: '00:01.4', tag: 'HOOK 01 // MUMBAI', line: '“Ad spend ₹0. Sirf raw street hooks & clipping pods.”' },
    { time: '00:04.8', tag: 'HOOK 02 // BENGALURU', line: '“1 podcast episode → 45 high-retention Reels in 4 hrs.”' },
    { time: '00:09.2', tag: 'HOOK 03 // DELHI NCR', line: '“Your music video deserves 6M organic plays, not 600.”' },
    { time: '00:13.6', tag: 'HOOK 04 // JAIPUR', line: '“Local shop to city cult icon — shot & cut for India.”' },
  ];

  const [hookIdx, setHookIdx] = useState(0);
  const [bars, setBars] = useState([38, 74, 52, 92, 66, 84, 44, 96, 58, 78, 49, 88, 62, 90, 42, 70]);

  useEffect(() => {
    const hookTimer = setInterval(() => {
      setHookIdx((i) => (i + 1) % HOOKS.length);
    }, 2800);

    const waveTimer = setInterval(() => {
      setBars((prev) => prev.map(() => Math.floor(24 + Math.random() * 76)));
    }, 180);

    return () => {
      clearInterval(hookTimer);
      clearInterval(waveTimer);
    };
  }, [HOOKS.length]);

  const activeHook = HOOKS[hookIdx];

  return (
    <div className="kinetic-deck">
      <div className="kinetic-deck__header">
        <span className="rec-badge">
          <span />
          LIVE EDIT DECK // 9:16
        </span>
        <span className="kinetic-deck__bpm">128 BPM • IST SYNC</span>
      </div>

      {/* Central kinetic vinyl / radar graphic */}
      <div className="kinetic-deck__center">
        <div className="vinyl-orbit">
          <div className="vinyl-orbit__ring vinyl-orbit__ring--outer" />
          <div className="vinyl-orbit__ring vinyl-orbit__ring--mid" />
          <button
            type="button"
            className="vinyl-core"
            onClick={onToggleBeat}
            data-cursor="PULSE"
            aria-label="Trigger studio beat pulse"
          >
            <Disc3 size={34} className="vinyl-spin" />
            <span>HIGHPLUG</span>
          </button>
        </div>

        {/* Live oscillating audio spectrum */}
        <div className="deck-spectrum" aria-hidden="true">
          {bars.map((h, i) => (
            <span
              key={i}
              style={{
                height: `${h}%`,
                background: i % 3 === 0 ? 'var(--marigold)' : 'var(--vermilion)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Kinetic Hinglish Caption Preview */}
      <div className="kinetic-caption-box">
        <div className="kinetic-caption-box__meta">
          <span>{activeHook.tag}</span>
          <span>{activeHook.time}</span>
        </div>
        <p key={hookIdx} className="kinetic-caption-box__text">
          {activeHook.line}
        </p>
      </div>

      {/* City Pod Live Pills */}
      <div className="deck-pods-row">
        <span>MUM • 14 PODS</span>
        <span>BLR • 09 PODS</span>
        <span>DEL • 15 PODS</span>
      </div>
    </div>
  );
}

/**
 * 2. SCROLLYTELLING INTERACTIVE STAGE VISUALS (Replaces 3 AI photos in ScrollyEngine)
 */
export function ScrollyVisualStage({ chapterIndex }) {
  const [pulseTick, setPulseTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setPulseTick((v) => (v + 1) % 100), 650);
    return () => clearInterval(t);
  }, []);

  if (chapterIndex === 0) {
    // Chapter 01: Social Presence Ops — Animated Reel Feed & Comment War-Room
    return (
      <div className="code-stage code-stage--ops">
        <div className="ops-phone">
          <div className="ops-phone__notch" />
          <div className="ops-phone__screen">
            <div className="ops-reel-wave" />
            <div className="ops-reel-tag">@filterkaapi.blr • REEL</div>
            <div className="ops-reel-title">ASMR Pour + Hinglish Hook</div>
            <div className="ops-reel-bars">
              <span style={{ width: `${65 + (pulseTick % 30)}%` }} />
              <span style={{ width: `${45 + ((pulseTick * 7) % 45)}%` }} />
            </div>
          </div>
        </div>

        <div className="ops-bubbles">
          <div className="ops-bubble is-1">
            <strong>+412% Profile Visits</strong>
            <span>Indiranagar &amp; Bandra Geo-Hooks</span>
          </div>
          <div className="ops-bubble is-2">
            <strong>Comment War-Room Active</strong>
            <span>“Bro location pin bhejo 🔥” → Replied in 2m</span>
          </div>
          <div className="ops-bubble is-3">
            <strong>Daily Cadence Locked</strong>
            <span>Reels • Stories • Trend Audio</span>
          </div>
        </div>
      </div>
    );
  }

  if (chapterIndex === 1) {
    // Chapter 02: Viral Clipping Swarm — 16:9 Master Slicing into 9:16 Pods
    return (
      <div className="code-stage code-stage--clip">
        <div className="master-track-box">
          <div className="master-track-box__label">
            <Scissors size={13} />
            <span>16:9 MASTER SHOOT / PODCAST (42:18)</span>
          </div>
          <div className="master-cuts-bar">
            {[0, 1, 2, 3, 4, 5].map((seg) => (
              <div
                key={seg}
                className={`master-cut-seg ${pulseTick % 6 === seg ? 'is-hot' : ''}`}
              />
            ))}
          </div>
        </div>

        <div className="swarm-arrow-row">
          <span>SLICED INTO 45+ VERTICAL CUTS</span>
        </div>

        <div className="swarm-pods-grid">
          {[
            { city: 'MUMBAI POD', count: '14 Pages', views: '2.1M' },
            { city: 'DELHI NCR', count: '11 Pages', views: '1.8M' },
            { city: 'BENGALURU', count: '08 Pages', views: '1.2M' },
            { city: 'PUNE / JAI', count: '05 Pages', views: '940K' },
          ].map((pod, idx) => (
            <div
              key={pod.city}
              className={`swarm-pod-node ${pulseTick % 4 === idx ? 'is-active' : ''}`}
            >
              <strong>{pod.city}</strong>
              <span>{pod.count}</span>
              <em>{pod.views}</em>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Chapter 03: Organic Music Video Push — Audio-Reactive Soundwave & Viral Chart Curve
  return (
    <div className="code-stage code-stage--music">
      <div className="music-vinyl-stage">
        <div className="music-disc">
          <div className="music-disc__groove" />
          <div className="music-disc__label">
            <span>RAAT KI</span>
            <strong>GALI</strong>
          </div>
        </div>

        <div className="music-chart-card">
          <div className="music-chart-card__head">
            <Radio size={13} style={{ color: 'var(--emerald)' }} />
            <span>SPOTIFY VIRAL 50 INDIA CURVE</span>
          </div>
          <svg viewBox="0 0 260 95" className="music-curve-svg" aria-hidden="true">
            <defs>
              <linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff4d29" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ff4d29" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 5 85 C 45 82, 70 74, 105 58 C 140 42, 165 48, 200 22 C 225 10, 242 8, 255 6 L 255 95 L 5 95 Z"
              fill="url(#curveGrad)"
            />
            <path
              d="M 5 85 C 45 82, 70 74, 105 58 C 140 42, 165 48, 200 22 C 225 10, 242 8, 255 6"
              fill="none"
              stroke="#ff4d29"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="255" cy="6" r="5" fill="#ffb800" />
          </svg>
          <div className="music-chart-card__foot">
            <span>14.2K Reel Audio Uses</span>
            <strong style={{ color: 'var(--emerald)' }}>₹0 Ad Spend</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. CASE STUDY KINETIC COVER ART (Replaces 4 AI photos in CaseStudiesRail)
 */
export function CaseMotionCover({ id, city }) {
  if (id === 'c1') {
    // Raat Ki Gali — Music Video Equalizer & Kinetic Lyrics
    return (
      <div className="case-art case-art--music">
        <div className="case-art__eq">
          {[42, 85, 64, 96, 52, 88, 70, 94, 48, 76, 62, 90].map((h, i) => (
            <span key={i} style={{ '--h': `${h}%`, '--d': `${i * 0.09}s` }} />
          ))}
        </div>
        <div className="case-art__center-badge">
          <Disc3 size={22} className="vinyl-spin" />
          <span>AUDIO SEEDING // 128 BPM</span>
        </div>
        <span className="case-card__city">{city}</span>
      </div>
    );
  }

  if (id === 'c2') {
    // Creator Podcast — Dual-Mic Waveform & Cut Markers
    return (
      <div className="case-art case-art--podcast">
        <svg viewBox="0 0 400 160" className="case-art__wave-svg" aria-hidden="true">
          <path
            className="wave-anim-1"
            d="M0 80 Q 40 20, 80 80 T 160 80 T 240 80 T 320 80 T 400 80"
            fill="none"
            stroke="#ffb800"
            strokeWidth="2.5"
          />
          <path
            className="wave-anim-2"
            d="M0 80 Q 40 130, 80 80 T 160 80 T 240 80 T 320 80 T 400 80"
            fill="none"
            stroke="#ff4d29"
            strokeWidth="2"
            opacity="0.7"
          />
        </svg>
        <div className="case-art__center-badge">
          <Mic size={19} style={{ color: 'var(--marigold)' }} />
          <span>25 CLIPS / EPISODE PIPELINE</span>
        </div>
        <span className="case-card__city">{city}</span>
      </div>
    );
  }

  if (id === 'c3') {
    // Filter Kaapi & Co. — Hyperlocal Radar Pulse
    return (
      <div className="case-art case-art--local">
        <div className="radar-rings">
          <span />
          <span />
          <span />
        </div>
        <div className="case-art__center-badge">
          <MapPin size={19} style={{ color: 'var(--vermilion)' }} />
          <span>100 FT RD • HYPERLOCAL REELS</span>
        </div>
        <span className="case-card__city">{city}</span>
      </div>
    );
  }

  // c4: Pan-India Network Constellation
  return (
    <div className="case-art case-art--network">
      <div className="network-nodes">
        <span className="net-node n1">MUM</span>
        <span className="net-node n2">BLR</span>
        <span className="net-node n3">DEL</span>
        <span className="net-node n4">JAI</span>
        <span className="net-node n5">PUN</span>
      </div>
      <div className="case-art__center-badge">
        <Sparkles size={18} style={{ color: 'var(--emerald)' }} />
        <span>38 LIVE CULTURE PODS</span>
      </div>
      <span className="case-card__city">{city}</span>
    </div>
  );
}
