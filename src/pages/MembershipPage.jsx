import React from 'react';
import { Link } from 'react-router-dom';

const STEPS = [
  {
    num: 1,
    title: 'Apply',
    desc: 'Fill in the short registration form with your batch, location and profession.'
  },
  {
    num: 2,
    title: 'Verify your e-mail',
    desc: 'Click the link we send you (or sign in with Google). Your details are checked for duplicates.'
  },
  {
    num: 3,
    title: 'Association verification',
    desc: 'An administrator — sometimes with your batch representative — confirms you are a JNV Palair alumnus.'
  },
  {
    num: 4,
    title: 'Get your member ID',
    desc: 'Once approved you receive a unique member ID and your digital alumni card.'
  },
  {
    num: 5,
    title: 'Complete your profile',
    desc: 'Add a photo, your expertise and your privacy preferences.'
  }
];

export default function MembershipPage() {
  return (
    <main className="page-section">
      <div className="container-3xl">
        <div className="page-header">
          <h1 className="page-title">Become a member</h1>
          <p className="page-subtitle">
            Membership is open to former students of JNV Palair. Every application is verified
            before it is activated.
          </p>
        </div>

        <div className="compact-stack" style={{ gap: '0.875rem' }}>
          {STEPS.map((step) => (
            <div key={step.num} className="step-card">
              <span className="step-circle" aria-hidden="true">
                {step.num}
              </span>
              <div>
                <h2 className="step-title">{step.title}</h2>
                <p className="step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            marginTop: '1.5rem',
            fontSize: '0.875rem',
            color: 'var(--slate-600)'
          }}
        >
          Verification is done by volunteers and may take a few days. We never ask for payment to
          join.
        </p>

        <div style={{ marginTop: '1.25rem' }}>
          <Link to="/register" className="btn btn-saffron">
            Start my application
          </Link>
        </div>
      </div>
    </main>
  );
}
