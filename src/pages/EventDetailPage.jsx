import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, MapPin } from 'lucide-react';
import { SEED_EVENTS } from '../data/seedData';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export default function EventDetailPage() {
  const { id } = useParams();
  const { token, profile } = useAuth();
  const [events, setEvents] = useState(SEED_EVENTS);
  const [myRsvp, setMyRsvp] = useState(null);
  const [guestCount, setGuestCount] = useState(0);
  const [notes, setNotes] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const isApproved = profile?.status === 'approved';

  useEffect(() => {
    api
      .getEvents()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setEvents(data);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!token || !isApproved) return;
    api
      .getMyRsvps(token)
      .then((list) => {
        const match = (list || []).find((r) => String(r.event_id) === String(id));
        setMyRsvp(match || null);
      })
      .catch(() => {});
  }, [token, isApproved, id]);

  const event = events.find((ev) => String(ev.id) === String(id)) || SEED_EVENTS[0];
  const seatsTaken = (event.rsvp_count || 17) + (myRsvp ? 1 : 0);
  const capacity = event.capacity || 600;
  const pct = Math.min(100, Math.max(3, Math.round((seatsTaken / capacity) * 100)));

  const handleRsvp = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    try {
      const saved = await api.rsvpEvent(token, event.id, guestCount, notes);
      setMyRsvp(saved);
      setStatusMsg(`Registration confirmed for ${event.title} (+${guestCount} guests).`);
    } catch (err) {
      setErrorMsg(err.message || 'Could not complete registration.');
    }
  };

  const handleCancel = async () => {
    setErrorMsg('');
    setStatusMsg('');
    try {
      await api.cancelRsvp(token, event.id);
      setMyRsvp(null);
      setStatusMsg('Your registration has been cancelled.');
    } catch (err) {
      setErrorMsg(err.message || 'Could not cancel registration.');
    }
  };

  return (
    <main className="page-section">
      <div className="container-5xl">
        <Link to="/events" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" /> All events
        </Link>

        <div style={{ marginBottom: '1.5rem' }}>
          <span className="badge-gold">{event.category || 'Alumni meet'}</span>
          <h1 className="page-title" style={{ marginTop: '0.625rem' }}>
            {event.title}
          </h1>
          <div className="event-meta-stack">
            <span className="event-meta-line">
              <CalendarDays size={15} aria-hidden="true" />
              {event.date_time_display || `${event.date}, ${event.time}`}
            </span>
            <span className="event-meta-line">
              <MapPin size={15} aria-hidden="true" />
              {event.venue || event.location}
            </span>
          </div>
        </div>

        {statusMsg && (
          <div className="portal-alert portal-alert-success" style={{ marginBottom: '1rem' }}>
            {statusMsg}
          </div>
        )}
        {errorMsg && (
          <div className="portal-alert portal-alert-error" style={{ marginBottom: '1rem' }}>
            {errorMsg}
          </div>
        )}

        <div className="sidebar-layout">
          <section className="surface-card">
            <h2
              style={{
                fontSize: '1.125rem',
                fontWeight: 700,
                color: 'var(--navy-900)',
                marginBottom: '0.75rem'
              }}
            >
              About this event
            </h2>
            <p
              style={{
                fontSize: '0.9375rem',
                lineHeight: 1.65,
                color: 'var(--slate-700)',
                whiteSpace: 'pre-line'
              }}
            >
              {event.description}
            </p>
            {event.image && (
              <img
                src={event.image}
                alt={event.title}
                style={{
                  marginTop: '1.25rem',
                  width: '100%',
                  maxHeight: 360,
                  objectFit: 'cover',
                  borderRadius: '0.75rem',
                  border: '1px solid var(--slate-200)'
                }}
              />
            )}
          </section>

          <aside className="surface-card">
            <h2
              style={{
                fontSize: '1.0625rem',
                fontWeight: 700,
                color: 'var(--navy-900)'
              }}
            >
              Registration
            </h2>
            <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--slate-700)' }}>
              <strong>{seatsTaken}</strong> of {capacity} seats taken
            </p>
            <div className="progress-track" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>

            <dl
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontSize: '0.8125rem',
                color: 'var(--slate-600)',
                marginBottom: '1.25rem'
              }}
            >
              <div>
                <dt style={{ fontWeight: 600, color: 'var(--slate-800)' }}>Contribution</dt>
                <dd>{event.fee || 'Free for alumni members'}</dd>
              </div>
              {event.registration_closes && (
                <div>
                  <dt style={{ fontWeight: 600, color: 'var(--slate-800)' }}>Registration closes</dt>
                  <dd>{event.registration_closes}</dd>
                </div>
              )}
              {event.contact && (
                <div>
                  <dt style={{ fontWeight: 600, color: 'var(--slate-800)' }}>Contact</dt>
                  <dd>{event.contact}</dd>
                </div>
              )}
            </dl>

            {isApproved ? (
              myRsvp ? (
                <div className="form-stack">
                  <span className="badge-emerald" style={{ alignSelf: 'flex-start' }}>
                    Registered (+{myRsvp.guest_count} guests)
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline btn-full"
                    onClick={handleCancel}
                  >
                    Cancel registration
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRsvp} className="form-stack">
                  <div>
                    <label htmlFor="detailGuests" className="label">
                      Additional family guests (0–10)
                    </label>
                    <input
                      id="detailGuests"
                      type="number"
                      min="0"
                      max="10"
                      className="input"
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label htmlFor="detailNotes" className="label">
                      Notes (optional)
                    </label>
                    <input
                      id="detailNotes"
                      className="input"
                      placeholder="Batch meetup or dietary notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-saffron btn-full">
                    Confirm registration
                  </button>
                </form>
              )
            ) : (
              <div className="form-stack">
                <Link to="/login" className="btn btn-saffron btn-full">
                  Sign in to register
                </Link>
                <p
                  style={{
                    textAlign: 'center',
                    fontSize: '0.8125rem',
                    color: 'var(--slate-600)'
                  }}
                >
                  Not a member yet?{' '}
                  <Link
                    to="/register"
                    style={{ fontWeight: 600, color: 'var(--navy-900)', textDecoration: 'underline' }}
                  >
                    Apply for membership
                  </Link>
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
