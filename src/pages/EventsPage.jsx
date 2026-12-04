import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { SEED_EVENTS } from '../data/seedData';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export default function EventsPage() {
  const { token, profile } = useAuth();
  const [events, setEvents] = useState(SEED_EVENTS);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const isApproved = profile?.status === 'approved';
  const isOfficeBearer =
    isApproved && ['office_bearer', 'super_admin'].includes(profile?.role);

  const [newTitle, setNewTitle] = useState('');
  const [newVenue, setNewVenue] = useState('JNV Palair Campus');
  const [newDate, setNewDate] = useState('2026-12-06T10:00');

  useEffect(() => {
    api
      .getEvents()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setEvents(data);
      })
      .catch(() => {});
  }, []);

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    try {
      const created = await api.createEvent(token, {
        title: newTitle,
        venue: newVenue,
        event_date: new Date(newDate).toISOString(),
        category: 'Alumni meet'
      });
      setEvents((prev) => [created, ...prev]);
      setNewTitle('');
      setStatusMsg(`Event "${created.title}" published.`);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to create event.');
    }
  };

  return (
    <main className="page-section">
      <div className="container-4xl">
        <div className="page-header">
          <h1 className="page-title">Events &amp; reunions</h1>
          <p className="page-subtitle">
            Alumni meets, reunions, career sessions and community activities.
          </p>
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

        {isOfficeBearer && (
          <section className="surface-card" style={{ marginBottom: '1.5rem' }}>
            <h2
              style={{
                fontSize: '1.0625rem',
                fontWeight: 700,
                color: 'var(--navy-900)',
                marginBottom: '0.875rem'
              }}
            >
              Publish a new event
            </h2>
            <form onSubmit={handleCreateEvent} className="form-grid-2">
              <input
                aria-label="New event title"
                className="input"
                placeholder="Event title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
              <input
                aria-label="New event venue"
                className="input"
                placeholder="Venue"
                value={newVenue}
                onChange={(e) => setNewVenue(e.target.value)}
                required
              />
              <input
                aria-label="New event date"
                type="datetime-local"
                className="input"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-saffron">
                Publish event
              </button>
            </form>
          </section>
        )}

        <div className="compact-stack" style={{ gap: '1rem' }}>
          {events.map((ev) => (
            <article key={ev.id} className="event-list-card">
              <span className="badge-gold">{ev.category || 'Alumni meet'}</span>
              <h2
                style={{
                  marginTop: '0.625rem',
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: 'var(--navy-900)'
                }}
              >
                <Link to={`/events/${ev.id}`}>{ev.title}</Link>
              </h2>

              <div className="event-meta-stack">
                <span className="event-meta-line">
                  <CalendarDays size={15} aria-hidden="true" />
                  {ev.date_time_display ||
                    `${ev.date_label || ev.date || ''}${ev.time_label || ev.time ? `, ${ev.time_label || ev.time}` : ''}`}
                </span>
                <span className="event-meta-line">
                  <MapPin size={15} aria-hidden="true" />
                  {ev.venue || ev.location}
                </span>
              </div>

              {ev.description && <p className="event-preview-text">{ev.description}</p>}

              <Link to={`/events/${ev.id}`} className="event-detail-link">
                Details &amp; registration <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
