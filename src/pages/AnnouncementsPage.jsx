import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Pin } from 'lucide-react';
import { SEED_POSTS } from '../data/seedData';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

function formatDate(post) {
  if (post.date_display) return post.date_display;
  if (!post.published_at) return '';
  return new Date(post.published_at).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export default function AnnouncementsPage() {
  const { token, profile } = useAuth();
  const [posts, setPosts] = useState(SEED_POSTS);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [bodyMarkdown, setBodyMarkdown] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const isOfficeBearer =
    profile?.status === 'approved' && ['office_bearer', 'super_admin'].includes(profile?.role);

  useEffect(() => {
    api
      .getPosts()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setPosts(data);
      })
      .catch(() => {});
  }, []);

  const handlePublish = async (e) => {
    e.preventDefault();
    try {
      const created = await api.createPost(token, {
        title,
        summary,
        body_markdown: bodyMarkdown,
        pinned: false,
        published: true
      });
      setPosts((prev) => [created, ...prev]);
      setTitle('');
      setSummary('');
      setBodyMarkdown('');
      setStatusMsg('Announcement published!');
    } catch (err) {
      setStatusMsg(err.message || 'Could not publish announcement.');
    }
  };

  return (
    <main className="page-section">
      <div className="container-3xl">
        <div className="page-header">
          <h1 className="page-title">Association announcements</h1>
          <p className="page-subtitle">
            Official notices published by the association&apos;s office bearers.
          </p>
        </div>

        {statusMsg && (
          <div className="portal-alert portal-alert-success" style={{ marginBottom: '1rem' }}>
            {statusMsg}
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
              Publish official announcement
            </h2>
            <form onSubmit={handlePublish} className="form-stack">
              <div>
                <label htmlFor="postTitle" className="label">
                  Title
                </label>
                <input
                  id="postTitle"
                  className="input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div>
                <label htmlFor="postSummary" className="label">
                  Short summary
                </label>
                <input
                  id="postSummary"
                  className="input"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="postMarkdown" className="label">
                  Notice content (Markdown supported)
                </label>
                <textarea
                  id="postMarkdown"
                  rows="4"
                  className="input"
                  value={bodyMarkdown}
                  onChange={(e) => setBodyMarkdown(e.target.value)}
                  required
                />
              </div>
              <div>
                <button type="submit" className="btn btn-saffron">
                  Publish announcement
                </button>
              </div>
            </form>
          </section>
        )}

        <div className="compact-stack" style={{ gap: '1rem' }}>
          {posts.map((post) => (
            <article key={post.id} className="announcement-card">
              <div className="announcement-badges">
                <span className="badge-gold">Official announcement</span>
                {post.pinned && (
                  <span className="badge-navy">
                    <Pin size={12} aria-hidden="true" /> Pinned
                  </span>
                )}
              </div>
              <h2 className="announcement-title">{post.title}</h2>
              <p className="announcement-date">{formatDate(post)}</p>
              <div className="announcement-body">
                <ReactMarkdown>{post.body_markdown}</ReactMarkdown>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
