import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';
import { HOUSES, MEMORY_CATEGORIES, SEED_MEMORIES } from '../data/seedData';
import { useAuth } from '../context/AuthContext';

const TONE_BADGE_CLASS = {
  emerald: 'badge-emerald',
  saffron: 'badge-saffron',
  gold: 'badge-gold',
  red: 'badge-red',
  navy: 'badge-navy'
};

export default function MemoriesPage() {
  const { user, profile } = useAuth();
  const [memories, setMemories] = useState(SEED_MEMORIES);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [reactedIds, setReactedIds] = useState({});

  const [newQuote, setNewQuote] = useState('');
  const [newCategory, setNewCategory] = useState('Hostel life');
  const [newHouse, setNewHouse] = useState(profile?.house || 'Aravali');
  const [postedNotice, setPostedNotice] = useState('');

  const filteredMemories =
    selectedCategory === 'All'
      ? memories
      : memories.filter((m) => m.category === selectedCategory);

  const toggleReact = (id) => {
    setReactedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleShareMemory = (e) => {
    e.preventDefault();
    if (!newQuote.trim()) return;
    const item = {
      id: `mem-local-${Date.now()}`,
      category: newCategory,
      tone: 'saffron',
      quote: newQuote.trim(),
      house: `${newHouse} House`,
      batch: profile?.batch_year || 2006,
      reactions: 1
    };
    setMemories((prev) => [item, ...prev]);
    setNewQuote('');
    setPostedNotice('Your memory has been added to the wall!');
  };

  return (
    <main
      className="page-section"
      style={{
        background: 'linear-gradient(to bottom, var(--white), rgba(255, 245, 235, 0.55))'
      }}
    >
      <div className="container-6xl">
        <div className="page-header">
          <p className="eyebrow">NAVODAYA DIARIES</p>
          <h1 className="page-title">The memory wall</h1>
          <p className="page-subtitle">
            PT at dawn, the mess bell, the migration year and that one friend who always had a
            torch. Read what other Navodayans remember, and add your own.
          </p>
        </div>

        <div className="sidebar-layout">
          <div>
            <div className="filter-pills-row" role="group" aria-label="Filter memories by tag">
              {MEMORY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill-btn${selectedCategory === cat ? ' active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredMemories.length === 0 ? (
              <div className="surface-card" style={{ textAlign: 'center', color: 'var(--slate-600)' }}>
                No memories tagged &ldquo;{selectedCategory}&rdquo; yet. Be the first to share one!
              </div>
            ) : (
              <div className="memories-masonry">
                {filteredMemories.map((mem) => {
                  const isReacted = Boolean(reactedIds[mem.id]);
                  const count = mem.reactions + (isReacted ? 1 : 0);
                  return (
                    <article key={mem.id} className="memory-card">
                      <div className="memory-card-top">
                        <span className={TONE_BADGE_CLASS[mem.tone] || 'badge-slate'}>
                          {mem.category}
                        </span>
                        <Quote size={18} className="memory-quote-icon" aria-hidden="true" />
                      </div>
                      <p className="memory-quote">{mem.quote}</p>
                      <p className="memory-author">
                        — {mem.house}, Batch of {mem.batch}
                      </p>
                      <button
                        type="button"
                        className={`memory-react-btn${isReacted ? ' reacted' : ''}`}
                        onClick={() => toggleReact(mem.id)}
                        aria-pressed={isReacted}
                      >
                        Same here! 😂 &middot; {count}
                      </button>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          <aside className="surface-card">
            <h2 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--navy-900)' }}>
              Share a memory
            </h2>
            {!user ? (
              <>
                <p
                  style={{
                    marginTop: '0.5rem',
                    fontSize: '0.875rem',
                    color: 'var(--slate-600)',
                    lineHeight: 1.55
                  }}
                >
                  Sign in as a member to share your own memory and react to others.
                </p>
                <div style={{ marginTop: '1rem' }}>
                  <Link to="/login" className="btn btn-saffron btn-full">
                    Sign in
                  </Link>
                </div>
              </>
            ) : (
              <form onSubmit={handleShareMemory} className="form-stack" style={{ marginTop: '0.875rem' }}>
                {postedNotice && (
                  <div className="portal-alert portal-alert-success">{postedNotice}</div>
                )}
                <div>
                  <label htmlFor="memoryCategory" className="label">
                    Category
                  </label>
                  <select
                    id="memoryCategory"
                    className="input"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                  >
                    {MEMORY_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="memoryHouse" className="label">
                    House
                  </label>
                  <select
                    id="memoryHouse"
                    className="input"
                    value={newHouse}
                    onChange={(e) => setNewHouse(e.target.value)}
                  >
                    {HOUSES.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="memoryQuote" className="label">
                    Your memory
                  </label>
                  <textarea
                    id="memoryQuote"
                    rows="4"
                    className="input"
                    placeholder="What still makes your batch laugh?"
                    value={newQuote}
                    onChange={(e) => setNewQuote(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-saffron btn-full">
                  Post memory
                </button>
              </form>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
