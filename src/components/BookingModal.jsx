import { useEffect, useState } from 'react';
import { CheckCircle, X } from 'lucide-react';
import { soundFX } from '../utils/sound';

export default function BookingModal({ open, initialPreset, onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: '',
    brandOrHandle: '',
    city: 'Mumbai',
    phoneOrWhatsapp: '',
    focus: initialPreset?.focus || 'Full-Stack Social + Clipping',
    budgetRange: initialPreset?.budgetRange || '₹45K - ₹90K/mo',
    brief: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open && initialPreset) {
      setForm((prev) => ({
        ...prev,
        focus: initialPreset.focus || prev.focus,
        budgetRange: initialPreset.budgetRange || prev.budgetRange,
      }));
    }
  }, [open, initialPreset]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          focus: form.focus || initialPreset?.focus || 'Full-Stack Social + Clipping',
          budgetRange: form.budgetRange || initialPreset?.budgetRange || '₹45K - ₹90K/mo',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit inquiry.');
      } else {
        soundFX.playBeatDrop();
        setTicket(data);
        onSuccess?.();
      }
    } catch {
      setError('Failed to reach backend server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Plug In with HIGHPLUG Media">
      <div className="modal-sheet">
        <div className="modal-header">
          <div>
            <div className="eyebrow">DIRECT STUDIO PLUG-IN</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', marginTop: 4 }}>
              Launch Your Organic Growth Pod
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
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

        {ticket ? (
          <div style={{ padding: '18px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--emerald)' }}>
              <CheckCircle size={28} />
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                  TICKET CONFIRMED // {ticket.ticketId}
                </div>
                <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--ivory)' }}>
                  You’re in the HIGHPLUG queue!
                </strong>
              </div>
            </div>
            <p style={{ color: 'var(--ivory-muted)', lineHeight: 1.6 }}>{ticket.message}</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setTicket(null);
                onClose();
              }}
            >
              Back to Studio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid form-grid--2" style={{ marginBottom: 14 }}>
              <div className="field">
                <label htmlFor="b-name">Your Name *</label>
                <input
                  id="b-name"
                  required
                  placeholder="e.g. Siddharth / Ananya"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="b-handle">IG / YouTube / Brand *</label>
                <input
                  id="b-handle"
                  required
                  placeholder="e.g. @yourhandle or Cafe Name"
                  value={form.brandOrHandle}
                  onChange={(e) => setForm({ ...form, brandOrHandle: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="b-city">Indian City *</label>
                <input
                  id="b-city"
                  required
                  placeholder="Mumbai / Bengaluru / Delhi / Pune"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="b-wa">WhatsApp Number</label>
                <input
                  id="b-wa"
                  placeholder="+91 98XXX XXXXX"
                  value={form.phoneOrWhatsapp}
                  onChange={(e) => setForm({ ...form, phoneOrWhatsapp: e.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="b-focus">Primary Focus</label>
                <select
                  id="b-focus"
                  value={form.focus}
                  onChange={(e) => setForm({ ...form, focus: e.target.value })}
                >
                  <option value="Full-Stack Social + Clipping">Full-Stack Social + Clipping</option>
                  <option value="Music Video Organic Push">Music Video Organic Push</option>
                  <option value="Viral Clipping Swarm">Viral Clipping Swarm</option>
                  <option value="Local Business Reel Takeover">Local Business Reel Takeover</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="b-budget">Monthly Budget (INR)</label>
                <select
                  id="b-budget"
                  value={form.budgetRange}
                  onChange={(e) => setForm({ ...form, budgetRange: e.target.value })}
                >
                  {initialPreset?.budgetRange && (
                    <option value={initialPreset.budgetRange}>
                      Custom Pod: {initialPreset.budgetRange}
                    </option>
                  )}
                  <option value="₹30K - ₹50K/mo">₹30K - ₹50K / month</option>
                  <option value="₹50K - ₹95K/mo">₹50K - ₹95K / month</option>
                  <option value="₹1L+ / Campaign">₹1L+ / Full Launch</option>
                </select>
              </div>
            </div>

            <div className="field" style={{ marginBottom: 16 }}>
              <label htmlFor="b-brief">Links or Goal Brief</label>
              <textarea
                id="b-brief"
                rows={3}
                placeholder="Tell us about your upcoming music video, podcast, creator channel, or local shop..."
                value={form.brief}
                onChange={(e) => setForm({ ...form, brief: e.target.value })}
              />
            </div>

            {error && (
              <p style={{ color: 'var(--vermilion)', fontSize: '0.85rem', marginBottom: 12 }}>{error}</p>
            )}

            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={submitting}>
              {submitting ? 'Generating Studio Ticket...' : 'Submit Brief to Mumbai & BLR Pod'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
