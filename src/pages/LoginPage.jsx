import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { user, profile, loading, signInWithGoogle, signInWithMagicLink } = useAuth();
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    if (profile?.status === 'approved') return <Navigate to="/directory" replace />;
    if (profile?.status === 'pending') return <Navigate to="/pending" replace />;
    return <Navigate to="/onboarding" replace />;
  }

  const handleGoogle = async () => {
    setErrorMessage('');
    setStatusMessage('');
    const res = await signInWithGoogle();
    if (res?.error) {
      setErrorMessage(res.error.message || 'Google sign-in failed.');
    } else if (res?.message) {
      setStatusMessage(res.message);
    }
  };

  const handleMagicLink = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setErrorMessage('');
    setStatusMessage('');
    const res = await signInWithMagicLink(email.trim());
    setSubmitting(false);
    if (res?.error) {
      setErrorMessage(res.error.message || 'Could not send magic link.');
    } else {
      setStatusMessage(
        res?.message || `Sign-in magic link sent to ${email.trim()}. Check your inbox!`
      );
    }
  };

  return (
    <main className="page-section">
      <div className="container-md">
        <div className="page-header">
          <h1 className="page-title" style={{ fontSize: '1.5rem' }}>
            Member sign in
          </h1>
          <p className="page-subtitle" style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Welcome back to the JNV Palair alumni community.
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

          <button
            type="button"
            className="btn btn-outline btn-full"
            onClick={handleGoogle}
            style={{ marginBottom: '1rem' }}
          >
            <strong style={{ color: 'var(--navy-900)' }}>G</strong> Continue with Google
          </button>

          <div
            style={{
              textAlign: 'center',
              margin: '0.75rem 0 1rem',
              fontSize: '0.75rem',
              color: 'var(--slate-500)',
              fontWeight: 500
            }}
          >
            or sign in with e-mail
          </div>

          <form onSubmit={handleMagicLink} className="form-stack">
            <div>
              <label htmlFor="magicEmail" className="label">
                Email Address
              </label>
              <input
                id="magicEmail"
                type="email"
                className="input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-navy btn-full" disabled={submitting}>
              {submitting ? 'Sending Magic Link...' : 'Send Magic Link'}
            </button>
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
          New here?{' '}
          <Link
            to="/register"
            style={{ fontWeight: 600, color: 'var(--navy-900)', textDecoration: 'underline' }}
          >
            Apply for membership
          </Link>
        </p>
      </div>
    </main>
  );
}
