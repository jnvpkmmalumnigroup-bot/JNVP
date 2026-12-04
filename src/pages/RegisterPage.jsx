import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { BATCH_YEARS } from '../data/seedData';
import { useAuth } from '../context/AuthContext';

const COUNTRY_CODES = [
  'India (+91)',
  'United States (+1)',
  'United Kingdom (+44)',
  'United Arab Emirates (+971)',
  'Canada (+1)',
  'Australia (+61)',
  'Singapore (+65)',
  'Germany (+49)',
  'Saudi Arabia (+966)',
  'Qatar (+974)',
  'Other'
];

const EMPLOYMENT_STATUSES = [
  'Employed',
  'Self-employed / Business',
  'Government / Public sector',
  'Higher studies / Student',
  'Homemaker',
  'Retired',
  'Looking for opportunities'
];

export default function RegisterPage() {
  const { user, profile, loading, signInWithGoogle, signInWithMagicLink } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('India (+91)');
  const [mobile, setMobile] = useState('');
  const [batchYear, setBatchYear] = useState('2006');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('India');
  const [employmentStatus, setEmploymentStatus] = useState('Employed');
  const [profession, setProfession] = useState('');
  const [company, setCompany] = useState('');
  const [designation, setDesignation] = useState('');
  const [language, setLanguage] = useState('English');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);

  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    if (profile?.status === 'approved') return <Navigate to="/directory" replace />;
    if (profile?.status === 'pending') return <Navigate to="/pending" replace />;
    return <Navigate to="/onboarding" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setStatusMessage('');
    if (!consent) {
      setErrorMessage('Please agree to the privacy policy, terms of use, and community guidelines.');
      return;
    }
    setSubmitting(true);
    const res = await signInWithMagicLink(email.trim());
    setSubmitting(false);
    if (res?.error) {
      setErrorMessage(res.error.message || 'Could not submit application right now.');
    } else {
      setStatusMessage(
        `Verification link sent to ${email.trim()}. Click the link in your inbox to activate your application for Batch ${batchYear}.`
      );
    }
  };

  return (
    <main className="page-section">
      <div className="container-2xl">
        <div className="page-header">
          <h1 className="page-title" style={{ fontSize: '1.5rem' }}>
            Apply for membership
          </h1>
          <p className="page-subtitle" style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Open to former students of Jawahar Navodaya Vidyalaya, Palair. Your batch
            representative verifies every application before activation.
          </p>
        </div>

        <div className="surface-card">
          {errorMessage && (
            <div className="portal-alert portal-alert-error" style={{ marginBottom: '1rem' }}>
              {errorMessage}
            </div>
          )}
          {statusMessage && (
            <div className="portal-alert portal-alert-success" style={{ marginBottom: '1rem' }}>
              {statusMessage}
            </div>
          )}

          <div style={{ marginBottom: '1.25rem' }}>
            <button
              type="button"
              className="btn btn-outline btn-full"
              onClick={() => signInWithGoogle()}
            >
              <strong style={{ color: 'var(--navy-900)' }}>G</strong> Apply quickly with Google
            </button>
            <p className="field-hint" style={{ textAlign: 'center', marginTop: '0.5rem' }}>
              Or complete the membership form below using your e-mail address.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="form-stack" style={{ gap: '1.5rem' }}>
            <fieldset className="fieldset-block">
              <legend className="fieldset-legend">Account</legend>
              <div>
                <label htmlFor="regName" className="label">
                  Full name *
                </label>
                <input
                  id="regName"
                  className="input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label htmlFor="regEmail" className="label">
                  E-mail address *
                </label>
                <input
                  id="regEmail"
                  type="email"
                  className="input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-grid-2">
                <div>
                  <label htmlFor="regCountryCode" className="label">
                    Country code *
                  </label>
                  <select
                    id="regCountryCode"
                    className="input"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="regMobile" className="label">
                    Mobile number *
                  </label>
                  <input
                    id="regMobile"
                    type="tel"
                    className="input"
                    placeholder="9876543210"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    required
                  />
                </div>
              </div>
            </fieldset>

            <fieldset className="fieldset-block">
              <legend className="fieldset-legend">Alumni details</legend>
              <div>
                <label htmlFor="regBatch" className="label">
                  Batch (admission year) *
                </label>
                <select
                  id="regBatch"
                  className="input"
                  value={batchYear}
                  onChange={(e) => setBatchYear(e.target.value)}
                >
                  {[...BATCH_YEARS].reverse().map((yr) => (
                    <option key={yr} value={yr}>
                      {yr} (Batch {yr - 1986})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-grid-2">
                <div>
                  <label htmlFor="regCity" className="label">
                    Current city *
                  </label>
                  <input
                    id="regCity"
                    className="input"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="regCountry" className="label">
                    Current country *
                  </label>
                  <input
                    id="regCountry"
                    className="input"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div>
                  <label htmlFor="regEmployment" className="label">
                    Employment status *
                  </label>
                  <select
                    id="regEmployment"
                    className="input"
                    value={employmentStatus}
                    onChange={(e) => setEmploymentStatus(e.target.value)}
                  >
                    {EMPLOYMENT_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="regProfession" className="label">
                    Profession or field *
                  </label>
                  <input
                    id="regProfession"
                    className="input"
                    placeholder="e.g. Medicine, Engineering, Teaching"
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div>
                  <label htmlFor="regCompany" className="label">
                    Current company / organisation
                  </label>
                  <input
                    id="regCompany"
                    className="input"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="regDesignation" className="label">
                    Designation
                  </label>
                  <input
                    id="regDesignation"
                    className="input"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="regLanguage" className="label">
                  Preferred communication language
                </label>
                <select
                  id="regLanguage"
                  className="input"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="English">English</option>
                  <option value="Telugu">తెలుగు (Telugu)</option>
                  <option value="Hindi">हिन्दी (Hindi)</option>
                </select>
              </div>

              <div>
                <label htmlFor="regNote" className="label">
                  Note for verification (optional)
                </label>
                <textarea
                  id="regNote"
                  rows="3"
                  className="input"
                  placeholder="House name, roll number, or batchmates who can vouch for you"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              <label
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.625rem',
                  fontSize: '0.875rem',
                  color: 'var(--slate-700)',
                  cursor: 'pointer'
                }}
              >
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  style={{ marginTop: '0.2rem' }}
                />
                <span>
                  I agree to the{' '}
                  <Link to="/privacy" style={{ color: 'var(--navy-900)', textDecoration: 'underline' }}>
                    Privacy policy
                  </Link>
                  ,{' '}
                  <Link to="/terms" style={{ color: 'var(--navy-900)', textDecoration: 'underline' }}>
                    Terms of use
                  </Link>
                  , and{' '}
                  <Link to="/guidelines" style={{ color: 'var(--navy-900)', textDecoration: 'underline' }}>
                    Community guidelines
                  </Link>
                  .
                </span>
              </label>

              <button type="submit" className="btn btn-saffron btn-full" disabled={submitting}>
                {submitting ? 'Submitting application...' : 'Submit membership application'}
              </button>
            </fieldset>
          </form>
        </div>

        <p
          style={{
            marginTop: '1.25rem',
            textAlign: 'center',
            fontSize: '0.875rem',
            color: 'var(--slate-600)'
          }}
        >
          Already a member?{' '}
          <Link
            to="/login"
            style={{ fontWeight: 600, color: 'var(--navy-900)', textDecoration: 'underline' }}
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
