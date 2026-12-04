import React from 'react';
import { Link } from 'react-router-dom';

const CONTENT = {
  terms: {
    title: 'Terms of use',
    subtitle: 'Guidelines governing access to the JNV Palair Alumni Association portal.',
    sections: [
      {
        heading: 'Eligibility & verified membership',
        body: 'Membership is open exclusively to former students of Jawahar Navodaya Vidyalaya, Palair. Accounts are verified by batch representatives or office bearers before directory and member-only features are activated.'
      },
      {
        heading: 'Respectful use of directory data',
        body: 'Member contact details visible in the directory are strictly for personal, mentoring, and association communication. Scraping, bulk solicitation, or sharing member information outside the association is prohibited.'
      },
      {
        heading: 'Account control',
        body: 'You may update your visibility preferences or permanently delete your account at any time from your profile page.'
      }
    ]
  },
  guidelines: {
    title: 'Community guidelines',
    subtitle: 'How we keep the JNV Palair alumni community welcoming, helpful, and trusted.',
    sections: [
      {
        heading: 'Be respectful across batches',
        body: 'Treat seniors, juniors, teachers, and staff with warmth and dignity. Disagreements should remain constructive and free from personal attacks.'
      },
      {
        heading: 'Keep opportunities and memories authentic',
        body: 'Only post genuine job, internship, or volunteering opportunities on the careers board. Keep memories lighthearted and respectful of everyone mentioned.'
      },
      {
        heading: 'Protect member privacy',
        body: 'Never share another alumnus’s phone number, e-mail address, or personal photos outside the portal without their explicit consent.'
      }
    ]
  }
};

export default function PolicyPage({ type = 'terms' }) {
  const doc = CONTENT[type] || CONTENT.terms;

  return (
    <main className="page-section">
      <div className="container-3xl">
        <div className="page-header">
          <h1 className="page-title">{doc.title}</h1>
          <p className="page-subtitle">{doc.subtitle}</p>
        </div>

        <div className="surface-card prose-jnv">
          {doc.sections.map((sec) => (
            <section key={sec.heading}>
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </section>
          ))}
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/privacy" className="btn btn-outline">
            Privacy policy
          </Link>
          <Link to="/about" className="btn btn-outline">
            About the association
          </Link>
        </div>
      </div>
    </main>
  );
}
