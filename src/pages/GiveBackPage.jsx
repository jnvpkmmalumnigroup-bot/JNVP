import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, ShieldCheck } from 'lucide-react';

const FIVE_OBJECTIVES = [
  {
    num: 1,
    title: 'Alumni Welfare',
    desc: 'Support fellow alumni during medical emergencies, health issues, and difficult situations.'
  },
  {
    num: 2,
    title: 'Student Welfare',
    desc: 'Support current JNV students with study materials, expert guidance, educational initiatives, and essential needs.'
  },
  {
    num: 3,
    title: 'Association Sustainability',
    desc: 'Build and maintain permanent infrastructure for the association.'
  },
  {
    num: 4,
    title: 'Future Initiatives',
    desc: 'Create opportunities and launch meaningful programs for future generations.'
  },
  {
    num: 5,
    title: 'Financial Independence',
    desc: 'Reduce reliance on individuals or specific batches for routine or small requirements.'
  }
];

export default function GiveBackPage() {
  return (
    <main className="page-section">
      <div className="container-3xl">
        <div className="page-header">
          <p className="eyebrow">PERMANENT CORPUS &amp; LEGACY</p>
          <h1 className="page-title">Give Back</h1>
          <p className="page-subtitle">
            Building a permanent, self-sustaining financial foundation for JNV Palair, Khammam —
            supporting students, standing by alumni, and strengthening our association for
            generations to come.
          </p>
        </div>

        {/* Core Vision: Corpus vs. Events */}
        <section className="surface-card prose-jnv" style={{ marginBottom: '1.25rem' }}>
          <h2 style={{ marginTop: 0 }}>Core Vision: Corpus vs. Events</h2>
          <p>
            <strong>Corpus First:</strong> Contributions are meant to build a permanent corpus—a
            strong, self-sustaining financial foundation—rather than just funding a single event.
          </p>

          <h3
            style={{
              marginTop: '1.25rem',
              marginBottom: '0.75rem',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--navy-900)'
            }}
          >
            Five Primary Objectives
          </h3>
          <div className="compact-stack" style={{ gap: '0.75rem' }}>
            {FIVE_OBJECTIVES.map((obj) => (
              <div
                key={obj.num}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.875rem',
                  padding: '0.875rem 1rem',
                  borderRadius: '0.75rem',
                  backgroundColor: 'var(--slate-50)',
                  border: '1px solid var(--slate-200)'
                }}
              >
                <span
                  className="step-circle"
                  style={{ width: '1.85rem', height: '1.85rem', fontSize: '0.8125rem' }}
                  aria-hidden="true"
                >
                  {obj.num}
                </span>
                <div>
                  <strong style={{ color: 'var(--navy-900)', fontSize: '0.9375rem' }}>
                    {obj.title}:
                  </strong>{' '}
                  <span style={{ color: 'var(--slate-700)', fontSize: '0.9375rem' }}>
                    {obj.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why a Corpus Matters Now & Long Term */}
        <section className="surface-card prose-jnv" style={{ marginBottom: '1.25rem' }}>
          <h2 style={{ marginTop: 0 }}>Why a Corpus Matters Now &amp; Long Term</h2>
          <ul>
            <li>
              <strong>Beyond 1,000+ Members &amp; WhatsApp Limits:</strong> With 1,000+ alumni
              already—and WhatsApp groups capped at 1,024 members—reaching remaining and future
              alumni (10,000+ over coming years) requires a dedicated mobile app and website.
              Building and maintaining them costs lakhs of rupees and requires independent funding.
            </li>
            <li>
              <strong>Employment &amp; Networking:</strong> Structured referral networks,
              professional interactions, and mentorship platforms require coordination,
              infrastructure, and resources.
            </li>
            <li>
              <strong>Student Welfare in Action:</strong> Funding study materials, coaching/expert
              classes, and mentorship helps give back meaningfully to JNV students.
            </li>
            <li>
              <strong>Supporting Hosting Batches:</strong> Receptions/reunions take heavy effort,
              time, and personal expense (such as the 15th batch working toward the December 5–6
              event). A strong corpus helps ease the burden on future hosting batches.
            </li>
            <li>
              <strong>Standing By Alumni in Emergencies:</strong> Starting with even one deserving
              alumnus this year and growing the corpus over 10, 20, or 30 years creates lasting
              emergency and medical support.
            </li>
          </ul>
        </section>

        {/* Legacy Wall & Transparency Commitments */}
        <section className="surface-card prose-jnv" style={{ marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <ShieldCheck size={20} style={{ color: 'var(--saffron-600)' }} aria-hidden="true" />
            <h2 style={{ margin: 0 }}>Legacy Wall &amp; Transparency Commitments</h2>
          </div>
          <p>
            <strong>The Legacy Wall:</strong> Every alumnus is equally part of JNV&apos;s legacy.
            Recognizing voluntary corpus contributions is not about ranking love for the school or
            glorifying individuals—it is about appreciating generosity and inspiring others to give
            back.
          </p>

          <h3
            style={{
              marginTop: '1.25rem',
              marginBottom: '0.5rem',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--navy-900)'
            }}
          >
            Transparency &amp; Accountability
          </h3>
          <ul>
            <li>
              The corpus is not anyone&apos;s personal money, and no individual can withdraw or
              misuse it.
            </li>
            <li>
              Funds will be kept securely—preferably in Fixed Deposits (FDs)—under proper
              institutional procedures.
            </li>
            <li>
              The principal corpus stays protected; use of FD interest is decided through Executive
              Committee (EC) discussion and voting.
            </li>
            <li>
              Quarterly financial statements will be shared transparently with full accountability
              for every rupee received and spent.
            </li>
          </ul>
        </section>

        {/* Closing Spirit */}
        <section
          style={{
            borderRadius: '1rem',
            backgroundColor: 'var(--navy-900)',
            color: 'var(--white)',
            padding: '1.75rem',
            boxShadow: 'var(--shadow-md)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <HeartHandshake size={20} style={{ color: 'var(--gold-300)' }} aria-hidden="true" />
            <h2 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--white)' }}>
              Closing Spirit
            </h2>
          </div>
          <p style={{ fontSize: '0.9375rem', lineHeight: 1.65, color: 'var(--navy-100)' }}>
            Voluntary, mission-driven service beyond titles, tenures, or a single reunion—building
            an enduring institution for future alumni, students, and generations to come.
          </p>
          <blockquote
            style={{
              marginTop: '1rem',
              paddingLeft: '1rem',
              borderLeft: '3px solid var(--saffron-500)',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--gold-300)',
              lineHeight: 1.55
            }}
          >
            &ldquo;A reunion brings us together for two days. But a strong corpus can keep us
            together for generations.&rdquo;
          </blockquote>

          <div
            style={{
              marginTop: '1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem'
            }}
          >
            <Link to="/register" className="btn btn-saffron">
              Join the association
            </Link>
            <Link to="/about" className="btn btn-outline-light">
              About &amp; governance
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
