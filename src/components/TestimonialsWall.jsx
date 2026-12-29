import { useEffect, useState } from 'react';
import { Flame, MapPin, MessageSquarePlus, Star } from 'lucide-react';
import { soundFX } from '../utils/sound';

const CATEGORIES = ['All', 'Creators', 'Music & Labels', 'D2C Brands', 'Local Business'];

export default function TestimonialsWall({ onActivity }) {
  const [testimonials, setTestimonials] = useState([]);
  const [activeCat, setActiveCat] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [form, setForm] = useState({
    name: '',
    role: '',
    handle: '',
    city: 'Mumbai',
    category: 'Creators',
    metric: '',
    quote: '',
  });

  const loadTestimonials = async (cat = activeCat) => {
    try {
      const qs = cat && cat !== 'All' ? `?category=${encodeURIComponent(cat)}` : '';
      const res = await fetch(`/api/testimonials${qs}`);
      const data = await res.json();
      setTestimonials(data.testimonials || []);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    loadTestimonials(activeCat);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCat]);

  const handleReact = async (id) => {
    soundFX.playClick(740);
    try {
      const res = await fetch(`/api/testimonials/${id}/react`, { method: 'POST' });
      const data = await res.json();
      setTestimonials((prev) =>
        prev.map((item) => (item.id === id ? { ...item, fireCount: data.fireCount } : item))
      );
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg('');
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg(data.error || 'Could not submit review.');
      } else {
        soundFX.playBeatDrop();
        setStatusMsg('Live! Your Indian client story is now published on the wall.');
        setForm({
          name: '',
          role: '',
          handle: '',
          city: 'Mumbai',
          category: 'Creators',
          metric: '',
          quote: '',
        });
        await loadTestimonials(activeCat);
        onActivity?.();
        setTimeout(() => setShowForm(false), 1200);
      }
    } catch {
      setStatusMsg('Network error submitting testimonial.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="testimonials" className="section-pad">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <div className="eyebrow">04 / REAL INDIAN VOICES & TESTIMONIALS</div>
            <h2 className="section-title">Trusted Across India’s Creator & Business Streets</h2>
          </div>
          <p className="section-sub">
            From Andheri West rappers and Indiranagar cafés to Jaipur handloom founders — real
            people building real organic momentum with HIGHPLUG Media. React live or drop your own story.
          </p>
        </div>

        <div className="testimonials-filter">
          <div className="pill-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`choice-pill ${activeCat === cat ? 'is-selected' : ''}`}
                onClick={() => {
                  soundFX.playClick(540);
                  setActiveCat(cat);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            id="open-testimonial-form-btn"
            className="btn-secondary"
            onClick={() => {
              soundFX.playClick(600);
              setShowForm((prev) => !prev);
            }}
            data-cursor="WRITE"
          >
            <MessageSquarePlus size={16} />
            {showForm ? 'Close Form' : 'Add Your Testimonial'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} className="studio-panel" style={{ marginBottom: 28 }}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>
              POST A LIVE TESTIMONIAL TO BACKEND DB
            </div>
            <div className="form-grid form-grid--2" style={{ marginBottom: 14 }}>
              <div className="field">
                <label htmlFor="t-name">Your Name *</label>
                <input
                  id="t-name"
                  required
                  placeholder="e.g. Aarav Joshi"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="t-handle">Instagram / Brand Handle</label>
                <input
                  id="t-handle"
                  placeholder="e.g. @aaravsounds"
                  value={form.handle}
                  onChange={(e) => setForm({ ...form, handle: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="t-city">City in India *</label>
                <input
                  id="t-city"
                  required
                  placeholder="e.g. Koramangala, Bengaluru"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="t-cat">Category</label>
                <select
                  id="t-cat"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="t-role">Role / Business</label>
                <input
                  id="t-role"
                  placeholder="e.g. Indie Musician / Cafe Owner"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="t-metric">Headline Outcome</label>
                <input
                  id="t-metric"
                  placeholder="e.g. 2.1M Organic Views"
                  value={form.metric}
                  onChange={(e) => setForm({ ...form, metric: e.target.value })}
                />
              </div>
            </div>
            <div className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="t-quote">Your Experience with HIGHPLUG Media *</label>
              <textarea
                id="t-quote"
                rows={3}
                required
                placeholder="Share how our social media management, clipping, or music video push worked for you..."
                value={form.quote}
                onChange={(e) => setForm({ ...form, quote: e.target.value })}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Publishing...' : 'Publish Live Testimonial'}
              </button>
              {statusMsg && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--emerald)' }}>
                  {statusMsg}
                </span>
              )}
            </div>
          </form>
        )}

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <article key={t.id} className="testimonial-card">
              <div>
                <div className="testimonial-card__top" style={{ marginBottom: 14 }}>
                  <span className="testimonial-metric">{t.metric}</span>
                  <div style={{ display: 'flex', gap: 2, color: 'var(--marigold)' }} aria-label="5 stars">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="testimonial-quote">“{t.quote}”</p>
              </div>

              <div className="testimonial-author">
                <div>
                  <h4>{t.name}</h4>
                  <p>
                    {t.role} • {t.handle}
                  </p>
                  <div className="testimonial-city">
                    <MapPin size={11} style={{ display: 'inline', marginRight: 4 }} />
                    {t.city}
                  </div>
                </div>

                <button
                  type="button"
                  className="fire-btn"
                  onClick={() => handleReact(t.id)}
                  title="Send Fire Reaction"
                  data-cursor="FIRE"
                >
                  <Flame size={14} style={{ color: 'var(--vermilion)' }} />
                  <span>{t.fireCount}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
