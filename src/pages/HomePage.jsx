import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarDays,
  Clock,
  Compass,
  HandHelping,
  IdCard,
  MapPin,
  Megaphone,
  Quote,
  Search,
  ShieldCheck,
  Users
} from 'lucide-react';
import {
  SEED_EVENTS,
  SEED_MEMORIES,
  SEED_OPPORTUNITIES,
  SEED_POSTS
} from '../data/seedData';
import { api } from '../lib/api';

const TONE_BADGE_CLASS = {
  emerald: 'badge-emerald',
  saffron: 'badge-saffron',
  gold: 'badge-gold',
  red: 'badge-red',
  navy: 'badge-navy'
};

const MEMBER_BENEFITS = [
  {
    icon: Users,
    title: 'Alumni directory',
    desc: 'Find batchmates and seniors by batch, city, profession or company — with privacy controls each member sets.'
  },
  {
    icon: IdCard,
    title: 'Digital alumni ID',
    desc: 'A verified membership card with a secure QR code anyone can check, without exposing your contact details.'
  },
  {
    icon: BadgeCheck,
    title: 'Verified membership',
    desc: 'Every member is verified by the association before joining the directory.'
  },
  {
    icon: ShieldCheck,
    title: 'Privacy first',
    desc: 'You decide what others see. Phone numbers and e-mail stay private unless you choose to share them.'
  }
];

function formatPostDate(post) {
  if (post.date_display) return post.date_display;
  if (!post.published_at) return '';
  return new Date(post.published_at).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export default function HomePage() {
  const [events, setEvents] = useState(SEED_EVENTS);
  const [posts, setPosts] = useState(SEED_POSTS);
  const [reactedIds, setReactedIds] = useState({});

  useEffect(() => {
    api
      .getEvents()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setEvents(data);
      })
      .catch(() => {});

    api
      .getPosts()
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setPosts(data);
      })
      .catch(() => {});
  }, []);

  const toggleReact = (id) => {
    setReactedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const featuredMemories = SEED_MEMORIES.slice(0, 6);
  const upcomingEvents = events.slice(0, 3);
  const recentPosts = posts.slice(0, 3);
  const latestOpenings = SEED_OPPORTUNITIES.slice(0, 3);

  return (
    <main>
      {/* ================= 1. HERO BANNER ================= */}
      <section className="hero-banner">
        <div className="hero-glow-top" aria-hidden="true" />
        <div className="hero-glow-bottom" aria-hidden="true" />
        <div className="container-6xl">
          <div className="hero-grid">
            <div>
              <span className="hero-pill">Jawahar Navodaya Vidyalaya, Palair</span>
              <h1 className="hero-title">JNV Palair Alumni Association</h1>
              <p className="hero-lead">
                One verified home for every batch — reconnect with classmates, support recent
                graduates, and take part in the association&apos;s work.
              </p>
              <div className="hero-actions">
                <Link to="/register" className="btn btn-saffron">
                  Apply for membership
                </Link>
                <Link to="/login" className="btn btn-outline-light">
                  Member sign in
                </Link>
              </div>
            </div>

            <div className="hero-crest-card">
              <img
                src="/assets/logo/Logo.jpg"
                alt="Jawahar Navodaya Vidyalaya Samiti emblem"
                className="hero-crest-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. NAVODAYA DIARIES (MEMORY WALL) ================= */}
      <section className="diaries-section">
        <div className="container-6xl">
          <div className="section-header-row">
            <div>
              <p className="eyebrow">NAVODAYA DIARIES</p>
              <h2 className="section-title">You know you&apos;re from JNV Palair when…</h2>
              <p className="section-sub">
                Hostel life, mess menus and the migration year: the little things every Navodayan
                remembers, and laughs about years later.
              </p>
            </div>
            <Link to="/memories" className="section-link">
              Visit the memory wall <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="memories-masonry memories-masonry-3">
            {featuredMemories.map((mem) => {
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

          <p className="diaries-footer-prompt">
            Got a memory that still makes your batch laugh?{' '}
            <Link to="/memories">Add it to the memory wall.</Link>
          </p>
        </div>
      </section>

      {/* ================= 3. UPCOMING EVENTS & ANNOUNCEMENTS SPLIT ================= */}
      <section className="split-updates-section">
        <div className="container-6xl">
          <div className="split-updates-grid">
            <div>
              <div className="split-col-header">
                <h2 className="split-col-title">Upcoming events</h2>
                <Link to="/events" className="section-link-navy">
                  All events
                </Link>
              </div>
              <div className="compact-stack">
                {upcomingEvents.map((ev) => (
                  <Link key={ev.id} to={`/events/${ev.id}`} className="compact-card">
                    <CalendarDays size={20} className="compact-card-icon" aria-hidden="true" />
                    <div>
                      <h3 className="compact-card-title">{ev.title}</h3>
                      <p className="compact-card-meta">
                        {ev.date_time_short || `${ev.date}, ${ev.time}`} &middot;{' '}
                        {ev.venue || ev.location}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="split-col-header">
                <h2 className="split-col-title">Announcements</h2>
                <Link to="/announcements" className="section-link-navy">
                  All announcements
                </Link>
              </div>
              <div className="compact-stack">
                {recentPosts.map((post) => (
                  <Link key={post.id} to="/announcements" className="compact-card">
                    <div>
                      <h3 className="compact-card-title">{post.title}</h3>
                      <p className="compact-card-meta">{formatPostDate(post)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. CAREERS & GUIDANCE SHOWCASE ================= */}
      <section className="careers-dark-section">
        <div className="container-6xl">
          <div className="section-header-row">
            <div>
              <p className="eyebrow eyebrow-gold">CAREERS &amp; GUIDANCE</p>
              <h2 className="section-title section-title-white">
                Navodayans helping Navodayans
              </h2>
              <p className="section-sub section-sub-light">
                Guidance from seniors, openings shared by alumni, and a place to ask for the help
                you need.
              </p>
            </div>
            <Link to="/careers" className="section-link section-link-gold">
              Open the careers board <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="careers-actions-grid">
            <Link to="/careers?tab=requests" className="career-action-card">
              <span className="saffron-icon-tile" aria-hidden="true">
                <Compass size={20} />
              </span>
              <h3 className="career-action-title">Seek guidance</h3>
              <p className="career-action-desc">
                Stuck on a career choice, an exam or a switch? Ask seniors who have been there.
              </p>
              <span className="career-action-link">
                Sign in to ask for guidance <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>

            <Link to="/careers?tab=requests" className="career-action-card">
              <span className="saffron-icon-tile" aria-hidden="true">
                <HandHelping size={20} />
              </span>
              <h3 className="career-action-title">Ask for an opportunity</h3>
              <p className="career-action-desc">
                Looking for a job, internship or referral? Tell the network what you need.
              </p>
              <span className="career-action-link">
                Sign in to post a request <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>

            <Link to="/careers" className="career-action-card">
              <span className="saffron-icon-tile" aria-hidden="true">
                <Megaphone size={20} />
              </span>
              <h3 className="career-action-title">Share an opportunity</h3>
              <p className="career-action-desc">
                Hiring, or know an opening? Post it for fellow Navodayans first.
              </p>
              <span className="career-action-link">
                Sign in to post an opportunity <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </div>

          <h3 className="openings-subheading">Latest openings from alumni</h3>
          <div className="openings-grid-3">
            {latestOpenings.map((opp) => (
              <Link
                key={opp.id}
                to={`/careers/opportunities/${opp.id}`}
                className="opp-card"
              >
                <div className="opp-badges">
                  <span className="badge-gold">{opp.type}</span>
                  <span className="badge-slate">{opp.industry}</span>
                </div>
                <h4 className="opp-title">{opp.title}</h4>
                <div className="opp-meta-list">
                  <span className="opp-meta-item">
                    <Building2 size={14} aria-hidden="true" /> {opp.organization}
                  </span>
                  <span className="opp-meta-item">
                    <MapPin size={14} aria-hidden="true" /> {opp.location}
                  </span>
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
        </div>
      </section>

      {/* ================= 5. MEMBERSHIP CTA BAND ================= */}
      <section className="membership-cta-band">
        <div className="membership-cta-inner">
          <Search size={32} className="membership-cta-icon" aria-hidden="true" />
          <h2 className="membership-cta-title">Are you a JNV Palair alumnus?</h2>
          <p className="membership-cta-desc">
            Apply in a few minutes. The association verifies each application before activating your
            membership and digital ID.
          </p>
          <div className="membership-cta-action">
            <Link to="/membership/apply" className="btn btn-navy">
              How membership works
            </Link>
          </div>
        </div>
      </section>

      {/* ================= 6. WHAT MEMBERS CAN DO ================= */}
      <section className="benefits-section">
        <div className="container-6xl">
          <h2 className="section-title">What members can do</h2>
          <div className="benefits-grid">
            {MEMBER_BENEFITS.map(({ icon: Icon, title, desc }) => (
              <article key={title} className="benefit-card">
                <span className="benefit-icon-tile" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <h3 className="benefit-title">{title}</h3>
                <p className="benefit-desc">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
