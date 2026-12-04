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
            We are a non-profit alumni community formed to give back to Jawahar Navodaya Vidyalaya,
            Palair, Khammam (JNVP)—the school that shaped outgoing students into who they are
            today—and to stand together across batches and generations.
          </p>
        </div>

        <div className="surface-card prose-jnv">
          <h2 style={{ marginTop: 0 }}>Our Vision</h2>
          <p>
            To build a self-sustaining, transparent, and enduring alumni institution—anchored by a
            protected permanent corpus and dedicated digital platforms—that unites past, present,
            and future Navodayans across generations to support one another and give back
            meaningfully to JNV Palair, Khammam.
          </p>

          <h2>Our Mission</h2>
          <ul>
            <li>
              <strong>Student Welfare:</strong> Support current JNV students with quality study
              materials, competitive exam guidance, educational initiatives, and mentorship.
            </li>
            <li>
              <strong>Alumni Welfare:</strong> Stand beside fellow alumni during medical
              emergencies, health challenges, and difficult times.
            </li>
            <li>
              <strong>Career &amp; Business Networking:</strong> Build structured job-referral
              networks, mentorship pathways, entrepreneurship/B2B support, and strong connections
              across batches.
            </li>
            <li>
              <strong>Sustainable Infrastructure &amp; Digital Reach:</strong> Grow beyond platform
              limits (such as WhatsApp&apos;s 1,024-member cap) through a dedicated website, mobile
              app, and lasting institutional systems that also ease the burden on reunion-hosting
              batches.
            </li>
            <li>
              <strong>Transparent, Accountable Governance:</strong> Safeguard principal corpus
              funds (preferably in Fixed Deposits), decide interest utilization through Executive
              Committee discussion and voting, and share regular financial updates with full
              accountability.
            </li>
          </ul>

          <h2>How We Are Built &amp; Governed</h2>
          <ul>
            <li>
              <strong>Corpus First, Not Just Events:</strong> Contributions are aimed at building a
              permanent corpus—a strong, self-sustaining financial foundation—rather than funding
              only single events.
            </li>
            <li>
              <strong>Legacy Wall:</strong> Every alumnus is equally part of JNV&apos;s legacy;
              recognizing voluntary corpus contributions is about appreciating generosity and
              inspiring others to give back, not ranking devotion or glorifying individuals.
            </li>
            <li>
              <strong>Financial Safeguards:</strong> The corpus is not personal money and cannot be
              withdrawn or misused by any individual; principal funds stay protected (preferably in
              Fixed Deposits), interest use is decided through Executive Committee (EC) process and
              voting, and quarterly financial statements are shared transparently.
            </li>
            <li>
              <strong>Registration &amp; Governance:</strong> Registered as{' '}
              <strong>NAVODAYANS THE ALUMNI ASSOCIATION OF JNV KHAMMAM</strong> (Registration No.
              474 of 2025, dated 8 May 2025, under the Telangana Societies Registration Act, 2001,
              Registration District: Medchal–Malkajgiri) and governed for the December 2026 –
              December 2028 term under the JNVP Alumni Association Governing Bylaws with a
              14-member Executive Committee, batch Management Representatives (MRs), an Advisory
              Board, and an EC-led governance model where a 3-member disciplinary team assists on
              request to examine issues and submit a report for a majority EC vote.
            </li>
            <li>
              <strong>Reunions &amp; Community Spirit:</strong> Alongside long-term institution
              building, gatherings like Milan &apos;26 (December 5–6, 2026, at JNV Palair, hosted
              by the 15th Batch) bring alumni, teachers, and students together—because &ldquo;a
              reunion brings us together for two days, but a strong corpus can keep us together for
              generations.&rdquo;
            </li>
          </ul>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginTop: '1.5rem'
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
              <article key={`${bearer.name}-${bearer.role}`} className="surface-card" style={{ padding: '1rem' }}>
                <img
                  src={bearer.photo}
                  alt={`${bearer.name} — ${bearer.role}`}
                  loading="lazy"
                  style={{
                    width: '100%',
                    height: 220,
                    objectFit: 'cover',
                    objectPosition: 'center top',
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
                    marginTop: '0.2rem',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    color: 'var(--slate-500)'
                  }}
                >
                  {bearer.batch}
                </p>
                {bearer.bio && (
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
                )}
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
