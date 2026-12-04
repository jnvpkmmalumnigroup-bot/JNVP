import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, Building2, Clock, MapPin } from 'lucide-react';
import { SEED_OPPORTUNITIES } from '../data/seedData';
import { useAuth } from '../context/AuthContext';

export default function OpportunityDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const opp = SEED_OPPORTUNITIES.find((item) => item.id === id) || SEED_OPPORTUNITIES[0];

  return (
    <main className="page-section">
      <div className="container-5xl">
        <Link to="/careers" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" /> All opportunities
        </Link>

        <div className="sidebar-layout">
          <article className="surface-card">
            <div className="opp-badges">
              <span className="badge-gold">{opp.type}</span>
              <span className="badge-slate">{opp.industry}</span>
            </div>
            <h1 className="page-title" style={{ marginTop: '0.25rem' }}>
              {opp.title}
            </h1>

            <div className="opp-meta-list" style={{ marginTop: '1rem' }}>
              <span className="opp-meta-item">
                <Building2 size={15} aria-hidden="true" /> {opp.organization}
              </span>
              <span className="opp-meta-item">
                <MapPin size={15} aria-hidden="true" /> {opp.location}
              </span>
              <span className="opp-meta-item">
                <Briefcase size={15} aria-hidden="true" /> {opp.experience}
              </span>
              <span className="opp-meta-item">
                <Clock size={15} aria-hidden="true" /> {opp.deadline_label}
              </span>
            </div>

            <div className="opp-skills" style={{ marginTop: '1rem' }}>
              {opp.skills.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>

            <div
              style={{
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--slate-200)'
              }}
            >
              <h2
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--navy-900)',
                  marginBottom: '0.5rem'
                }}
              >
                About this opening
              </h2>
              <p style={{ fontSize: '0.9375rem', lineHeight: 1.65, color: 'var(--slate-700)' }}>
                {opp.description}
              </p>
            </div>
          </article>

          <aside className="surface-card">
            <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--navy-900)' }}>
              How to apply
            </h2>
            <p
              style={{
                marginTop: '0.5rem',
                fontSize: '0.875rem',
                color: 'var(--slate-600)',
                lineHeight: 1.55
              }}
            >
              Shared by <strong>{opp.posted_by}</strong>.
            </p>
            {user ? (
              <p
                style={{
                  marginTop: '0.875rem',
                  fontSize: '0.875rem',
                  color: 'var(--slate-700)',
                  lineHeight: 1.55
                }}
              >
                Reach out through the verified Alumni Directory to connect directly with the poster
                for a referral or application link.
              </p>
            ) : (
              <div style={{ marginTop: '1rem' }}>
                <p
                  style={{
                    fontSize: '0.8125rem',
                    color: 'var(--slate-600)',
                    marginBottom: '0.875rem'
                  }}
                >
                  Sign in as a verified member to view contact instructions and apply.
                </p>
                <Link to="/login" className="btn btn-saffron btn-full">
                  Sign in to apply
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
