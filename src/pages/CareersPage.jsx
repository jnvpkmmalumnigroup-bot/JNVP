import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  Clock,
  Compass,
  HandHelping,
  MapPin,
  Megaphone,
  MessageSquare
} from 'lucide-react';
import { OPPORTUNITY_TYPES, SEED_OPPORTUNITIES } from '../data/seedData';
import { useAuth } from '../context/AuthContext';

export default function CareersPage() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'requests' ? 'requests' : 'opportunities';
  const [selectedType, setSelectedType] = useState('All');

  const setTab = (tab) => {
    if (tab === 'requests') {
      setSearchParams({ tab: 'requests' });
    } else {
      setSearchParams({});
    }
  };

  const filteredOpportunities =
    selectedType === 'All'
      ? SEED_OPPORTUNITIES
      : SEED_OPPORTUNITIES.filter((opp) => opp.type === selectedType);

  return (
    <main className="page-section">
      <div className="container-6xl">
        <div className="page-header-row">
          <div>
            <h1 className="page-title">Careers &amp; guidance</h1>
            <p className="page-subtitle">
              Openings shared by alumni, and a members-only board to ask for guidance or an
              opportunity. Seniors answer, juniors ask: that is the Navodaya way.
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.625rem',
            marginBottom: '1.5rem'
          }}
        >
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setTab('requests')}
          >
            <Compass size={16} aria-hidden="true" /> Seek guidance
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setTab('requests')}
          >
            <HandHelping size={16} aria-hidden="true" /> Ask for an opportunity
          </button>
          <Link to={user ? '/careers' : '/login'} className="btn btn-saffron">
            <Megaphone size={16} aria-hidden="true" /> Post an opportunity
          </Link>
        </div>

        <div className="section-tabs" role="tablist" aria-label="Careers sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'opportunities'}
            className={`section-tab-btn${activeTab === 'opportunities' ? ' active' : ''}`}
            onClick={() => setTab('opportunities')}
          >
            Opportunities
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'requests'}
            className={`section-tab-btn${activeTab === 'requests' ? ' active' : ''}`}
            onClick={() => setTab('requests')}
          >
            Requests from members
          </button>
        </div>

        {activeTab === 'opportunities' ? (
          <>
            <div className="filter-pills-row" role="group" aria-label="Filter by opportunity type">
              {OPPORTUNITY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`filter-pill-btn${selectedType === type ? ' active' : ''}`}
                  onClick={() => setSelectedType(type)}
                  aria-pressed={selectedType === type}
                >
                  {type}
                </button>
              ))}
            </div>

            {filteredOpportunities.length === 0 ? (
              <div className="surface-card" style={{ textAlign: 'center', color: 'var(--slate-600)' }}>
                No openings listed under &ldquo;{selectedType}&rdquo; right now.
              </div>
            ) : (
              <div className="openings-grid-2">
                {filteredOpportunities.map((opp) => (
                  <Link
                    key={opp.id}
                    to={`/careers/opportunities/${opp.id}`}
                    className="opp-card"
                  >
                    <div className="opp-badges">
                      <span className="badge-gold">{opp.type}</span>
                      <span className="badge-slate">{opp.industry}</span>
                    </div>
                    <h2 className="opp-title">{opp.title}</h2>
                    <div className="opp-meta-list">
                      <div className="opp-meta-row">
                        <span className="opp-meta-item">
                          <Building2 size={14} aria-hidden="true" /> {opp.organization}
                        </span>
                        <span className="opp-meta-item">
                          <MapPin size={14} aria-hidden="true" /> {opp.location}
                        </span>
                      </div>
                      <span className="opp-meta-item">
                        <Briefcase size={14} aria-hidden="true" /> {opp.experience}
                      </span>
                    </div>
                    <div className="opp-skills">
                      {opp.skills.map((skill) => (
                        <span key={skill} className="skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="opp-footer">
                      <Clock size={13} aria-hidden="true" /> {opp.deadline_label}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="auth-gate-card">
            <MessageSquare size={32} className="auth-gate-icon" aria-hidden="true" />
            <h2
              style={{
                fontSize: '1.125rem',
                fontWeight: 700,
                color: 'var(--navy-900)'
              }}
            >
              The requests board is for members
            </h2>
            <p
              style={{
                marginTop: '0.5rem',
                fontSize: '0.875rem',
                color: 'var(--slate-600)',
                lineHeight: 1.55
              }}
            >
              {user
                ? 'Members can post career guidance questions or referral requests here. New community requests will appear as verified alumni submit them.'
                : 'Sign in as a verified JNV Palair alumnus to ask seniors for guidance, request a referral, or help fellow Navodayans.'}
            </p>
            {!user && (
              <div style={{ marginTop: '1.25rem' }}>
                <Link to="/login" className="btn btn-saffron">
                  Sign in
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
