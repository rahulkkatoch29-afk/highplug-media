import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollyVisualStage } from './CreativeStages';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    num: '01 // PRESENCE MANAGEMENT',
    title: 'Full-Stack Social Ops for Creators, Brands & Local Icons',
    desc: 'From Bandra cafés and Jaipur D2C labels to Bengaluru tech voices — we take over daily Reels, scripting, Hinglish/regional hooks, story sequences, and comment community war-rooms so your page stays culturally alive every single day.',
    caption: 'Live Reel cadence + Hinglish comment war-room in Mumbai & BLR',
    tags: ['Daily Reels & Shorts', 'Hinglish + Regional Hooks', 'Community Ops'],
    kpis: [
      { value: '24/7', label: 'Trend Radar' },
      { value: '4.2x', label: 'Avg Profile Visits' },
      { value: '₹0', label: 'Ad Burn Needed' },
    ],
  },
  {
    num: '02 // HIGH-VELOCITY CLIPPING',
    title: 'One Podcast or Shoot → 45+ Viral Vertical Clips',
    desc: 'Long videos die without distribution. Our dedicated Mumbai & Pune clipping pods slice your podcasts, vlogs, founder talks, and live sessions into kinetic 9:16 cuts seeded across 38 Indian meme, city, and culture pages.',
    caption: 'Real-time 16:9 master slicing into 38 Pan-India clipping pods',
    tags: ['Multi-Pod Distribution', 'Kinetic Hinglish Captions', '4-Hr Turnaround'],
    kpis: [
      { value: '38', label: 'Indian Clip Pods' },
      { value: '78%', label: '3-Sec Hook Hold' },
      { value: '90+', label: 'Cuts / Month' },
    ],
  },
  {
    num: '03 // MUSIC VIDEO & ORGANIC PUSH',
    title: 'Organic Music Video & Drop Marketing That Moves Streets',
    desc: 'Don’t let a ₹5L music video flatline on YouTube. We engineer pre-drop audio teasers, street-reaction edits, lyric kinetic reels, and micro-creator dance/POV loops across Mumbai, Delhi NCR, and Chandigarh.',
    caption: 'Zero-ad-burn audio seeding & Spotify Viral 50 India trajectory',
    tags: ['Audio Trend Seeding', 'Creator POV Loops', 'Spotify & YT Funnel'],
    kpis: [
      { value: '94', label: 'Music Videos Pushed' },
      { value: '6.4M', label: 'Top Organic Drop' },
      { value: '14.2K', label: 'Reel Audio Uses' },
    ],
  },
];

export default function ScrollyEngine() {
  const containerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.chapter-card');
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const current = CHAPTERS[activeIdx];

  return (
    <section id="engine" ref={containerRef} className="section-pad scrolly-section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <div className="eyebrow">01 / SCROLLYTELLING ENGINE</div>
            <h2 className="section-title">Built for India’s Attention Economy</h2>
          </div>
          <p className="section-sub">
            Scroll through how HIGHPLUG Media turns creators, indie artists, D2C labels, and local
            neighbourhood businesses into unmistakable culture staples.
          </p>
        </div>

        <div className="scrolly-layout">
          <div className="scrolly-chapters">
            {CHAPTERS.map((chap, idx) => (
              <article
                key={chap.num}
                className={`chapter-card ${activeIdx === idx ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                data-cursor="FOCUS"
              >
                <div className="chapter-card__num">{chap.num}</div>
                <h3>{chap.title}</h3>
                <p>{chap.desc}</p>
                <div className="chapter-tags">
                  {chap.tags.map((tag) => (
                    <span key={tag} className="chapter-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="scrolly-visual-sticky">
            <div className="stage-monitor" data-cursor="STAGE">
              <div className="stage-monitor__media">
                <ScrollyVisualStage chapterIndex={activeIdx} />
              </div>
              <div className="stage-monitor__body">
                <div className="eyebrow">{current.num}</div>
                <p style={{ marginTop: 8, color: 'var(--ivory-muted)', fontSize: '0.92rem' }}>
                  {current.caption}
                </p>
                <div className="stage-monitor__kpis">
                  {current.kpis.map((kpi) => (
                    <div key={kpi.label} className="stage-kpi">
                      <strong>{kpi.value}</strong>
                      <span>{kpi.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
