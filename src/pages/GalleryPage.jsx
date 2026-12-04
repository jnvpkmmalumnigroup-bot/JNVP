import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ExternalLink, Link2 } from 'lucide-react';
import { SEED_ALBUMS, SEED_VIDEO_LINKS } from '../data/seedData';
import { useAuth } from '../context/AuthContext';

export default function GalleryPage() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'links' ? 'links' : 'albums';

  const setTab = (tab) => {
    if (tab === 'links') {
      setSearchParams({ tab: 'links' });
    } else {
      setSearchParams({});
    }
  };

  return (
    <main className="page-section">
      <div className="container-6xl">
        <div className="page-header">
          <h1 className="page-title">Photos &amp; videos</h1>
          <p className="page-subtitle">
            Albums from reunions, school days and alumni meets, plus videos and photo folders shared
            by members.
          </p>
        </div>

        <div className="section-tabs" role="tablist" aria-label="Gallery sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'albums'}
            className={`section-tab-btn${activeTab === 'albums' ? ' active' : ''}`}
            onClick={() => setTab('albums')}
          >
            Albums <span className="tab-count-pill">{SEED_ALBUMS.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'links'}
            className={`section-tab-btn${activeTab === 'links' ? ' active' : ''}`}
            onClick={() => setTab('links')}
          >
            Videos &amp; links <span className="tab-count-pill">{SEED_VIDEO_LINKS.length}</span>
          </button>
        </div>

        {activeTab === 'albums' ? (
          <>
            <div className="albums-grid">
              {SEED_ALBUMS.map((album) => (
                <Link
                  key={album.id}
                  to={`/gallery/albums/${album.id}`}
                  className="album-card"
                >
                  <div className="album-cover-wrap">
                    <img
                      src={album.cover}
                      alt={album.title}
                      className="album-cover-img"
                      loading="lazy"
                    />
                    <span className="album-count-pill">{album.photos.length} photos</span>
                  </div>
                  <div className="album-card-body">
                    <h2 className="album-card-title">{album.title}</h2>
                    <p className="album-card-desc">{album.description}</p>
                  </div>
                </Link>
              ))}
            </div>

            {!user && (
              <p
                style={{
                  marginTop: '2rem',
                  textAlign: 'center',
                  fontSize: '0.875rem',
                  color: 'var(--slate-600)'
                }}
              >
                <Link
                  to="/login"
                  style={{ fontWeight: 600, color: 'var(--navy-900)', textDecoration: 'underline' }}
                >
                  Sign in
                </Link>{' '}
                to see members-only albums and add your own photos.
              </p>
            )}
          </>
        ) : (
          <div className="sidebar-layout">
            <div className="openings-grid-2">
              {SEED_VIDEO_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="video-link-card"
                >
                  <div className="video-link-header" aria-hidden="true">
                    <Link2 size={28} />
                  </div>
                  <div className="album-card-body">
                    <span className="badge-slate">{item.type}</span>
                    <h2 className="album-card-title" style={{ marginTop: '0.5rem' }}>
                      {item.title}
                    </h2>
                    <p className="album-card-desc">{item.description}</p>
                    <div
                      style={{
                        marginTop: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '0.75rem',
                        color: 'var(--slate-500)'
                      }}
                    >
                      <span>{item.date}</span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          color: 'var(--saffron-600)',
                          fontWeight: 600
                        }}
                      >
                        Open link <ExternalLink size={12} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <aside className="surface-card">
              <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--navy-900)' }}>
                Share a video or folder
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
                  ? 'Have a Google Drive photo folder or reunion video? Share the link with your batch representative or office bearers to feature it here.'
                  : 'Sign in as a verified member to share Google Drive folders, YouTube reunion videos, or photo albums with fellow alumni.'}
              </p>
              {!user && (
                <div style={{ marginTop: '1rem' }}>
                  <Link to="/login" className="btn btn-saffron btn-full">
                    Sign in
                  </Link>
                </div>
              )}
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
