import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ArrowUpRight, Flame, Play, Radio, Sparkles, Volume2, VolumeX, Zap } from 'lucide-react';
import AmbientCanvas from './components/AmbientCanvas';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import ScrollyEngine from './components/ScrollyEngine';
import ClipLab from './components/ClipLab';
import CaseStudiesRail from './components/CaseStudiesRail';
import TestimonialsWall from './components/TestimonialsWall';
import EstimatorAndBooking from './components/EstimatorAndBooking';
import BookingModal from './components/BookingModal';
import MotionStudyModal from './components/MotionStudyModal';
import { HeroMotionDeck } from './components/CreativeStages';
import { soundFX } from './utils/sound';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [liveStats, setLiveStats] = useState({
    totalClipsShipped: 18420,
    organicViewsMillions: 142.6,
    activeIndianPods: 38,
  });
  const [activityFeed, setActivityFeed] = useState([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState(null);
  const [blueprintOpen, setBlueprintOpen] = useState(false);

  const heroCardRef = useRef(null);

  const fetchLivePulse = useCallback(async () => {
    try {
      const res = await fetch('/api/stats');
      const data = await res.json();
      if (data.stats) setLiveStats(data.stats);
      if (data.recentActivity) setActivityFeed(data.recentActivity);
    } catch {
      // ignore
    }
  }, []);

  // Real-time IST clock + backend pulse
  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Date().toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    fetchLivePulse();
    return () => clearInterval(timer);
  }, [fetchLivePulse]);

  // Lenis butter-smooth scroll synced with GSAP ScrollTrigger (Top 20 site gold standard)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Entrance Split-Text choreography once preloader completes
  useEffect(() => {
    if (!introDone) return;
    const ctx = gsap.context(() => {
      gsap.from('.split-line__inner', {
        yPercent: 115,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });
    return () => ctx.revert();
  }, [introDone]);

  // 3D Gaze / Tilt interaction on hero studio reel frame (Agent Card / Josh Comeau lesson)
  const handleHeroMouseMove = (e) => {
    const card = heroCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: dx * 12,
      rotateX: -dy * 12,
      transformPerspective: 900,
      duration: 0.45,
      ease: 'power2.out',
    });
  };

  const handleHeroMouseLeave = () => {
    const card = heroCardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundFX.setEnabled(next);
    if (next) soundFX.playBeatDrop();
  };

  const openBookingWith = (preset = null) => {
    soundFX.playClick(640);
    setBookingPreset(preset);
    setBookingOpen(true);
  };

  return (
    <>
      <AmbientCanvas />
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor />
      {!introDone && <Preloader onComplete={() => setIntroDone(true)} />}

      <div className="app-shell">
        <header className="top-nav">
          <a href="#top" className="brand-mark" data-cursor="HOME">
            <span className="brand-mark__bolt">
              <Zap size={16} fill="currentColor" />
            </span>
            <span>HIGHPLUG</span>
            <span className="brand-mark__tag">MEDIA • IN</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#engine">Engine</a>
            <a href="#cliplab">Clip Lab</a>
            <a href="#work">Indian Cases</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#pricing">INR Pods</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className={`sound-btn ${soundOn ? 'is-on' : ''}`}
              onClick={toggleSound}
              aria-label="Toggle studio sound effects"
            >
              <span className="sound-bars">
                <span />
                <span />
                <span />
              </span>
              {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>{soundOn ? 'SFX ON' : 'SFX OFF'}</span>
            </button>

            <button
              type="button"
              className="btn-primary"
              onClick={() => openBookingWith(null)}
              data-cursor="PLUG IN"
            >
              Plug In Now
              <ArrowUpRight size={16} />
            </button>
          </div>
        </header>

        <main id="top">
          {/* HERO SECTION */}
          <section className="hero">
            <div className="container">
              <div className="hero__meta-bar">
                <div className="hero__live-dot">
                  <i />
                  <span>MUMBAI • BENGALURU • DELHI NCR • JAIPUR • PUNE</span>
                </div>
                <div>IST LIVE // {istTime || 'LOADING IST'}</div>
                <button
                  type="button"
                  onClick={() => setBlueprintOpen(true)}
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--marigold)',
                    textDecoration: 'underline',
                    textUnderlineOffset: 4,
                  }}
                >
                  20-SITE MOTION STUDY ↗
                </button>
              </div>

              <div className="hero__grid">
                <div>
                  <h1 className="hero__title">
                    <span className="split-line">
                      <span className="split-line__inner">WE PLUG</span>
                    </span>
                    <span className="split-line">
                      <span className="split-line__inner hero__accent">INDIA’S CREATORS</span>
                    </span>
                    <span className="split-line">
                      <span className="split-line__inner">INTO CULTURE.</span>
                    </span>
                  </h1>

                  <p className="hero__lead hero-reveal">
                    <strong>HIGHPLUG Media</strong> runs full-stack social presence for Indian
                    content creators, D2C brands, and local businesses — and turns raw shoots &amp;
                    music videos into unstoppable organic reach through high-velocity{' '}
                    <strong>clipping pods</strong>.
                  </p>

                  <div className="hero__cta-row hero-reveal">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => openBookingWith(null)}
                      data-cursor="BOOK"
                    >
                      <Sparkles size={17} />
                      Start Your Organic Push
                    </button>
                    <a href="#cliplab" className="btn-secondary" data-cursor="PLAY">
                      <Play size={16} />
                      Try Live Clipping Lab
                    </a>
                  </div>

                  <div className="hero__metrics-strip hero-reveal">
                    <div>
                      <div className="hero-stat__val">{liveStats.organicViewsMillions}M+</div>
                      <div className="hero-stat__label">Organic India Views</div>
                    </div>
                    <div>
                      <div className="hero-stat__val">
                        {liveStats.totalClipsShipped.toLocaleString('en-IN')}
                      </div>
                      <div className="hero-stat__label">Live Clips Shipped</div>
                    </div>
                    <div>
                      <div className="hero-stat__val">{liveStats.activeIndianPods}</div>
                      <div className="hero-stat__label">Active City Pods</div>
                    </div>
                  </div>
                </div>

                <div
                  className="hero-stage"
                  onMouseMove={handleHeroMouseMove}
                  onMouseLeave={handleHeroMouseLeave}
                >
                  <div ref={heroCardRef} className="hero-reel-frame" data-cursor="TILT">
                    <HeroMotionDeck onToggleBeat={toggleSound} />
                  </div>

                  <div className="floating-plate floating-plate--left">
                    <strong>6.4M VIEWS</strong>
                    <span>Indi Hip-Hop Push • ₹0 Ads</span>
                  </div>

                  <div className="floating-plate floating-plate--right">
                    <strong>3.8x WALK-INS</strong>
                    <span>Indiranagar &amp; Bandra Locals</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* MARQUEE BAND */}
          <div className="marquee-band" aria-label="Services ticker">
            <div className="marquee-track">
              {[
                'SOCIAL MEDIA MANAGEMENT',
                'VIRAL CLIPPING PODS',
                'MUSIC VIDEO ORGANIC PUSH',
                'HINGLISH & REGIONAL HOOKS',
                'LOCAL BUSINESS REELS',
                'CREATOR ECOSYSTEM OPS',
                'SOCIAL MEDIA MANAGEMENT',
                'VIRAL CLIPPING PODS',
                'MUSIC VIDEO ORGANIC PUSH',
                'HINGLISH & REGIONAL HOOKS',
                'LOCAL BUSINESS REELS',
                'CREATOR ECOSYSTEM OPS',
              ].map((item, idx) => (
                <div key={idx} className="marquee-item">
                  <span>//</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* LIVE BACKEND PULSE STRIP */}
          <div className="pulse-strip">
            <div className="container pulse-strip__inner">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Radio size={15} style={{ color: 'var(--vermilion)' }} />
                <span className="pulse-strip__badge">LIVE STUDIO PULSE:</span>
                <span>
                  {activityFeed[0]?.text ||
                    '@kvibemumbai (Mumbai) hit 6.4M organic reel views via HIGHPLUG Clipping Swarm'}
                </span>
              </div>
              <span style={{ color: 'var(--emerald)' }}>
                <Flame size={13} style={{ display: 'inline', marginRight: 4 }} />
                Backend Connected &amp; Live
              </span>
            </div>
          </div>

          {/* SCROLLYTELLING ENGINE */}
          <ScrollyEngine />

          {/* PLAYABLE CLIPPING LAB */}
          <ClipLab onSimulated={fetchLivePulse} />

          {/* INDIAN CASE STUDIES */}
          <CaseStudiesRail />

          {/* TESTIMONIALS WALL */}
          <TestimonialsWall onActivity={fetchLivePulse} />

          {/* INR ESTIMATOR */}
          <EstimatorAndBooking onBooked={(preset) => openBookingWith(preset)} />
        </main>

        <footer className="site-footer">
          <div className="container">
            <div className="footer-top">
              <div>
                <div className="eyebrow" style={{ marginBottom: 12 }}>
                  READY TO OWN INDIA’S FEED?
                </div>
                <div className="footer-huge">
                  HIGHPLUG<span>.</span>
                </div>
              </div>

              <div style={{ maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 14 }}>
                <p style={{ color: 'var(--ivory-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  Operating from Lower Parel (Mumbai) &amp; Indiranagar (Bengaluru) — scaling
                  creators, indie musicians, D2C labels, and local businesses across India.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button type="button" className="btn-primary" onClick={() => openBookingWith(null)}>
                    Plug In With Us
                    <ArrowUpRight size={16} />
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => setBlueprintOpen(true)}>
                    Motion Study Notes
                  </button>
                </div>
              </div>
            </div>

            <div className="footer-bottom">
              <span>© 2026 HIGHPLUG MEDIA INDIA. CRAFTED FOR CREATORS, BRANDS &amp; ARTISTS.</span>
              <span>MUMBAI • BENGALURU • DELHI NCR • JAIPUR • PUNE • CHANDIGARH</span>
            </div>
          </div>
        </footer>
      </div>

      <BookingModal
        open={bookingOpen}
        initialPreset={bookingPreset}
        onClose={() => setBookingOpen(false)}
        onSuccess={fetchLivePulse}
      />

      <MotionStudyModal open={blueprintOpen} onClose={() => setBlueprintOpen(false)} />
    </>
  );
}
