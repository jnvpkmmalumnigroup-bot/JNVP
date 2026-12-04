import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { OFFICE_BEARERS } from '../data/seedData';

export default function AboutPage() {
  return (
    <main className="page-section">
      <div className="container-3xl">
        <div className="page-header">
          <h1 className="page-title">About the association</h1>
          <p className="page-subtitle">
            The alumni community of Jawahar Navodaya Vidyalaya, Palair (Khammam district,
            Telangana) — connecting every batch since 1987.
          </p>
        </div>

        <div className="surface-card prose-jnv">
          <h2>What the portal is for</h2>
          <p>
            The JNV Palair Alumni Association portal brings together former students across all
            batches in one verified, privacy-first home. Members can find batchmates in the
            directory, register for reunions and campus meets, share job and mentoring
            opportunities, and preserve memories from hostel days.
          </p>
          <ul>
            <li>Verified alumni directory with member-controlled contact visibility.</li>
            <li>Batch-representative verification to keep the community trusted and spam-free.</li>
            <li>Event registrations, campus mentoring, student scholarships, and photo archives.</li>
          </ul>

          <h2>Mission, office bearers and governance</h2>
          <p>
            The JNV Palair Khammam Alumni Association is a registered alumni society governed by
            its elected Executive Committee and Batch Representatives. We work closely with the
            school administration to support current students, felicitate teachers, and strengthen
            lifelong Navodayan camaraderie.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '1.25rem'
            }}
          >
            <a
              href="/assets/gallery/BYE-LAWS OF ALUMNI.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              View Association Bye-Laws (PDF) <ExternalLink size={15} aria-hidden="true" />
            </a>
            <a
              href="/assets/gallery/Registration_certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Registration Certificate (PDF) <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <section style={{ marginTop: '2rem' }}>
          <h2
            style={{
              fontSize: '1.25rem',
              fontWeight: 700,
              color: 'var(--navy-900)',
              marginBottom: '1rem'
            }}
          >
            Office bearers
          </h2>
          <div className="openings-grid-3">
            {OFFICE_BEARERS.map((bearer) => (
              <article key={bearer.role} className="surface-card" style={{ padding: '1rem' }}>
                <img
                  src={bearer.photo}
                  alt={bearer.name}
                  style={{
                    width: '100%',
                    height: 180,
                    objectFit: 'cover',
                    borderRadius: '0.75rem',
                    marginBottom: '0.75rem'
                  }}
                />
                <span className="badge-gold">{bearer.role}</span>
                <h3
                  style={{
                    marginTop: '0.5rem',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--navy-900)'
                  }}
                >
                  {bearer.name}
                </h3>
                <p
                  style={{
                    marginTop: '0.35rem',
                    fontSize: '0.8125rem',
                    color: 'var(--slate-600)',
                    lineHeight: 1.5
                  }}
                >
                  {bearer.bio}
                </p>
              </article>
            ))}
          </div>
        </section>

        <div
          style={{
            marginTop: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}
        >
          <Link to="/register" className="btn btn-saffron">
            Apply for membership
          </Link>
          <Link to="/guidelines" className="btn btn-outline">
            Community guidelines
          </Link>
        </div>
      </div>
    </main>
  );
}
