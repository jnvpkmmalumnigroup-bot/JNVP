import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import { SEED_ALBUMS } from '../data/seedData';

export default function AlbumDetailPage() {
  const { id } = useParams();
  const album = SEED_ALBUMS.find((a) => a.id === id) || SEED_ALBUMS[0];
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <main className="page-section">
      <div className="container-6xl">
        <Link to="/gallery" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" /> Back to gallery
        </Link>

        <div className="page-header">
          <span className="badge-emerald">{album.visibility}</span>
          <h1 className="page-title" style={{ marginTop: '0.5rem' }}>
            {album.title}
          </h1>
          <p className="page-subtitle" style={{ marginTop: '0.35rem' }}>
            {album.photos.length} photos &middot; created {album.created_at}
          </p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.9375rem', color: 'var(--slate-700)' }}>
            {album.description}
          </p>
        </div>

        <div className="photo-square-grid">
          {album.photos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="photo-tile"
              onClick={() => setSelectedPhoto(photo)}
              aria-label={`View ${photo.caption}`}
            >
              <img src={photo.src} alt={photo.caption} loading="lazy" />
              {photo.isCover && <span className="photo-cover-pill">Cover</span>}
            </button>
          ))}
        </div>

        {selectedPhoto && (
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.caption}
            onClick={() => setSelectedPhoto(null)}
          >
            <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close preview"
              >
                <X size={18} aria-hidden="true" />
              </button>
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                style={{ width: '100%', maxHeight: '78vh', objectFit: 'contain', background: '#071433' }}
              />
              <div style={{ padding: '0.875rem 1.25rem', fontSize: '0.9375rem', fontWeight: 600, color: 'var(--navy-900)' }}>
                {selectedPhoto.caption}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
