import { useEffect, useState } from 'react';
import { Scissors, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { soundFX } from '../utils/sound';

const SCENARIOS = [
  { id: 'music-video', label: 'Indie Music Video' },
  { id: 'podcast', label: 'Creator Podcast' },
  { id: 'local-cafe', label: 'Local Cafe / Shop' },
  { id: 'd2c-brand', label: 'Indian D2C Drop' },
];

const HOOK_STYLES = ['Beat-Drop Kinetic', 'Story-First Raw', 'Meme-Reaction Cut'];
const LANGUAGES = ['Hinglish', 'Hinglish + Regional', 'English Metro'];

export default function ClipLab({ onSimulated }) {
  const [scenarioId, setScenarioId] = useState('music-video');
  const [hookStyle, setHookStyle] = useState('Beat-Drop Kinetic');
  const [regionalLang, setRegionalLang] = useState('Hinglish + Regional');
  const [clipCount, setClipCount] = useState(45);
  const [bars, setBars] = useState([45, 72, 34, 88, 60, 92, 50, 78, 40, 86, 65, 95, 52, 74, 48, 82]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const runSimulation = async (playAudio = true) => {
    setLoading(true);
    if (playAudio) soundFX.playBeatDrop();

    // Animate waveform bars dramatically while calling live backend
    const interval = setInterval(() => {
      setBars((prev) => prev.map(() => Math.floor(20 + Math.random() * 80)));
    }, 95);

    try {
      const res = await fetch('/api/clip-lab/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenarioId, hookStyle, regionalLang, clipCount }),
      });
      const data = await res.json();
      setResult(data);
      onSimulated?.(data);
    } catch {
      // Fallback handled cleanly
    } finally {
      setTimeout(() => {
        clearInterval(interval);
        setLoading(false);
      }, 420);
    }
  };

  useEffect(() => {
    runSimulation(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="cliplab" className="section-pad">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <div className="eyebrow">02 / PLAYABLE CLIPPING LAB</div>
            <h2 className="section-title">Test Our Viral Clipping Engine Live</h2>
          </div>
          <p className="section-sub">
            Inspired by interactive studios that let you play with the craft: slice an Indian
            music video, podcast, or café shoot into 9:16 distribution cuts via our live backend.
          </p>
        </div>

        <div className="cliplab-grid">
          <div className="studio-panel">
            <div className="control-group">
              <div className="control-label">
                <span>1. Select Asset Type</span>
                <span>INDIA NETWORK</span>
              </div>
              <div className="pill-grid">
                {SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    className={`choice-pill ${scenarioId === sc.id ? 'is-selected' : ''}`}
                    onClick={() => {
                      soundFX.playClick(580);
                      setScenarioId(sc.id);
                    }}
                    data-cursor="SELECT"
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-group">
              <div className="control-label">
                <span>2. Hook & Edit Rhythm</span>
                <span>9:16 VERTICAL</span>
              </div>
              <div className="pill-grid">
                {HOOK_STYLES.map((hs) => (
                  <button
                    key={hs}
                    type="button"
                    className={`choice-pill ${hookStyle === hs ? 'is-selected' : ''}`}
                    onClick={() => {
                      soundFX.playClick(620);
                      setHookStyle(hs);
                    }}
                  >
                    {hs}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-group">
              <div className="control-label">
                <span>3. Cultural Language Layer</span>
                <span>GEO-SEEDING</span>
              </div>
              <div className="pill-grid">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    className={`choice-pill ${regionalLang === lang ? 'is-selected' : ''}`}
                    onClick={() => {
                      soundFX.playClick(660);
                      setRegionalLang(lang);
                    }}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="control-group">
              <div className="control-label">
                <span>4. Monthly Clip Volume</span>
                <span style={{ color: 'var(--marigold)', fontWeight: 700 }}>{clipCount} Clips / Mo</span>
              </div>
              <input
                type="range"
                min={15}
                max={120}
                step={5}
                value={clipCount}
                onChange={(e) => setClipCount(Number(e.target.value))}
                className="range-slider"
                aria-label="Monthly Clip Volume"
              />
            </div>

            <button
              type="button"
              id="run-clip-lab-btn"
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={() => runSimulation(true)}
              disabled={loading}
              data-cursor="CLIP IT"
            >
              <Scissors size={17} />
              {loading ? 'Slicing Hooks & Seeding Pods...' : 'Generate Live Clip Simulation'}
            </button>
          </div>

          <div className="cliplab-stage">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <div className="eyebrow" style={{ color: 'var(--vermilion)' }}>
                  LIVE TIMELINE OUTPUT // {result?.simulationId || 'SIM-LIVE'}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.35rem',
                    marginTop: 4,
                  }}
                >
                  {result?.title || 'Indie Music Video — "Raat Ki Gali"'}
                </h3>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  padding: '5px 10px',
                  borderRadius: 999,
                  border: '1px solid var(--hairline-strong)',
                }}
              >
                {result?.totalSimulations || 312} SIMS RUN
              </span>
            </div>

            <div className="timeline-track">
              <div className="timeline-bars" aria-hidden="true">
                {bars.map((val, idx) => (
                  <div
                    key={idx}
                    className="timeline-bar"
                    style={{
                      height: `${val}%`,
                      background: idx % 4 === 0 ? 'var(--marigold)' : 'var(--vermilion)',
                    }}
                  />
                ))}
              </div>
              <div className="timeline-slices">
                {(result?.timelineCuts || []).map((hook, idx) => (
                  <div key={idx} className="slice-block">
                    <strong>CUT 0{idx + 1}</strong>
                    <span>{hook}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="control-label" style={{ marginBottom: 8 }}>
                <span>Activated Indian Distribution Pods</span>
                <span>ORGANIC SWARM</span>
              </div>
              <div className="pill-grid">
                {(result?.podsActivated || []).map((pod) => (
                  <span key={pod} className="chapter-tag" style={{ color: 'var(--ivory)' }}>
                    <Zap size={11} style={{ display: 'inline', marginRight: 5, color: 'var(--marigold)' }} />
                    {pod}
                  </span>
                ))}
              </div>
            </div>

            <div className="sim-results-grid">
              <div className="sim-metric">
                <div className="sim-metric__num">
                  {result ? `${(result.projectedViews / 1000000).toFixed(2)}M` : '3.82M'}
                </div>
                <div className="sim-metric__label">
                  <TrendingUp size={11} style={{ display: 'inline', marginRight: 4 }} />
                  Est. Organic Views
                </div>
              </div>
              <div className="sim-metric">
                <div className="sim-metric__num">
                  {result ? `${(result.projectedShares / 1000).toFixed(1)}K` : '129.8K'}
                </div>
                <div className="sim-metric__label">
                  <Sparkles size={11} style={{ display: 'inline', marginRight: 4 }} />
                  Reel Shares & Saves
                </div>
              </div>
              <div className="sim-metric">
                <div className="sim-metric__num" style={{ color: 'var(--emerald)' }}>
                  ₹{result ? (result.organicCpmSavedINR / 100000).toFixed(1) : '5.5'}L
                </div>
                <div className="sim-metric__label">Ad Spend Saved</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
