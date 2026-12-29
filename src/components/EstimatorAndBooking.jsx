import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/sound';

const CLIENT_TYPES = [
  { id: 'creator', label: 'Content Creator' },
  { id: 'musician', label: 'Music Artist / Label' },
  { id: 'local-business', label: 'Local Business' },
  { id: 'd2c-brand', label: 'Indian D2C Brand' },
];

const GOALS = [
  { id: 'social-mgmt', label: 'Social Media Management' },
  { id: 'clipping-swarm', label: 'Viral Clipping Swarm' },
  { id: 'music-push', label: 'Music Video Organic Push' },
  { id: 'full-stack', label: 'Full-Stack Growth' },
];

export default function EstimatorAndBooking({ onBooked }) {
  const [clientType, setClientType] = useState('musician');
  const [goal, setGoal] = useState('music-push');
  const [clipsPerMonth, setClipsPerMonth] = useState(45);
  const [regionMix, setRegionMix] = useState('multi-regional');
  const [estimate, setEstimate] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchEstimate = async () => {
      try {
        const res = await fetch('/api/estimate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clientType, goal, clipsPerMonth, regionMix }),
        });
        const data = await res.json();
        if (active) setEstimate(data);
      } catch {
        // ignore
      }
    };
    fetchEstimate();
    return () => {
      active = false;
    };
  }, [clientType, goal, clipsPerMonth, regionMix]);

  const formatINR = (num) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(
      num || 0
    );

  return (
    <section id="pricing" className="section-pad" style={{ borderTop: '1px solid var(--hairline)' }}>
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <div className="eyebrow">05 / TRANSPARENT INDIA RETENTION ENGINE</div>
            <h2 className="section-title">Build Your Custom Growth Pod in ₹ INR</h2>
          </div>
          <p className="section-sub">
            No hidden agency retainers. Configure your monthly clipping volume, regional Hinglish
            language coverage, and social management scope live.
          </p>
        </div>

        <div className="estimator-wrap">
          <div className="studio-panel">
            <div className="control-group">
              <div className="control-label">
                <span>Who Are We Scaling?</span>
                <span>INDIA ECOSYSTEM</span>
              </div>
              <div className="pill-grid">
                {CLIENT_TYPES.map((ct) => (
                  <button
                    key={ct.id}
                    type="button"
                    className={`choice-pill ${clientType === ct.id ? 'is-selected' : ''}`}
                    onClick={() => {
                      soundFX.playClick(520);
                      setClientType(ct.id);
                    }}
                  >
                    {ct.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-group">
              <div className="control-label">
                <span>Primary Campaign Engine</span>
                <span>ORGANIC FIRST</span>
              </div>
              <div className="pill-grid">
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className={`choice-pill ${goal === g.id ? 'is-selected' : ''}`}
                    onClick={() => {
                      soundFX.playClick(560);
                      setGoal(g.id);
                    }}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-group">
              <div className="control-label">
                <span>Language & Culture Reach</span>
                <span>REGIONAL TARGETING</span>
              </div>
              <div className="pill-grid">
                <button
                  type="button"
                  className={`choice-pill ${regionMix === 'pan-india' ? 'is-selected' : ''}`}
                  onClick={() => {
                    soundFX.playClick(600);
                    setRegionMix('pan-india');
                  }}
                >
                  Hinglish + Metro Cities
                </button>
                <button
                  type="button"
                  className={`choice-pill ${regionMix === 'multi-regional' ? 'is-selected' : ''}`}
                  onClick={() => {
                    soundFX.playClick(600);
                    setRegionMix('multi-regional');
                  }}
                >
                  Pan-India + Regional (Punjabi / Marathi / South)
                </button>
              </div>
            </div>

            <div className="control-group" style={{ marginBottom: 0 }}>
              <div className="control-label">
                <span>Monthly Vertical Reels & Clips</span>
                <span style={{ color: 'var(--marigold)', fontWeight: 700 }}>{clipsPerMonth} Clips</span>
              </div>
              <input
                type="range"
                min={15}
                max={120}
                step={5}
                value={clipsPerMonth}
                onChange={(e) => setClipsPerMonth(Number(e.target.value))}
                className="range-slider"
                aria-label="Clips per month"
              />
            </div>
          </div>

          <div className="price-card">
            <div>
              <div className="eyebrow" style={{ marginBottom: 10 }}>
                LIVE POD ESTIMATE
              </div>
              <div className="price-display">
                {formatINR(estimate?.monthlyINR || 83600)} <span>/ month</span>
              </div>
              <p style={{ color: 'var(--ivory-muted)', fontSize: '0.9rem', marginTop: 8 }}>
                Projected 30-day organic reach:{' '}
                <strong style={{ color: 'var(--marigold)' }}>
                  {estimate ? `${(estimate.estOrganicViews / 1000000).toFixed(2)}M+` : '5.17M+'} views
                </strong>{' '}
                across {estimate?.podsAssigned || 8} Indian clipping pods.
              </p>
            </div>

            <ul className="deliverables-list">
              {(estimate?.deliverables || []).map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} style={{ color: 'var(--emerald)', flexShrink: 0, marginTop: 2 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={() => {
                soundFX.playBeatDrop();
                onBooked?.({
                  focus: GOALS.find((g) => g.id === goal)?.label || 'Full-Stack Growth',
                  budgetRange: `${formatINR(estimate?.monthlyINR || 83600)}/mo`,
                });
              }}
              data-cursor="PLUG IN"
            >
              <Sparkles size={17} />
              Lock This Pod & Book Discovery Call
              <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
