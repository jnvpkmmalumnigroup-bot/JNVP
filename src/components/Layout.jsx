import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV_ITEMS = [
  { label: 'About', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Careers', to: '/careers' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Memories', to: '/memories' },
  { label: 'Announcements', to: '/announcements' },
  { label: 'Give Back', to: '/give-back' },
  { label: 'Membership', to: '/membership/apply' }
];

function NavItems({ onNavigate }) {
  return NAV_ITEMS.map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      className={({ isActive }) => `site-nav-link${isActive ? ' active' : ''}`}
      onClick={onNavigate}
    >
      {item.label}
    </NavLink>
  ));
}

export default function Layout({ children }) {
  const { user, profile, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const membersMenuRef = useRef(null);

  const isApproved = profile?.status === 'approved';
  const canApprove =
    isApproved && ['batch_rep', 'office_bearer', 'super_admin'].includes(profile?.role);
  const isAdmin = isApproved && ['office_bearer', 'super_admin'].includes(profile?.role);
  const displayName = profile?.full_name?.split(' ')[0] || 'Member';
  const initial = (profile?.full_name || user?.email || 'A').charAt(0).toUpperCase();

  useEffect(() => {
    setMenuOpen(false);
    setDrawerOpen(false);
    if (location.hash) {
      const target = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (membersMenuRef.current && !membersMenuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSignOut = async () => {
    setMenuOpen(false);
    setDrawerOpen(false);
    await signOut();
    navigate('/');
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* ================= STICKY WHITE TOP HEADER ================= */}
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="site-brand" aria-label="JNV Palair Alumni Association home">
            <img src="/assets/logo/Logo.jpg" alt="" className="site-brand-crest" />
            <span className="site-brand-text">
              <span className="site-brand-title">JNV Palair</span>
              <span className="site-brand-sub">Alumni Association</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Main">
            <NavItems />
          </nav>

          <div className="site-actions" ref={membersMenuRef}>
            {!user ? (
              <div className="site-auth-desktop">
                <Link to="/login" className="btn-header-signin">
                  Sign in
                </Link>
                <Link to="/register" className="btn-header-join">
                  Join
                </Link>
              </div>
            ) : (
              <div className="members-menu-wrap">
                <button
                  type="button"
                  className="member-chip"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  aria-label="Members Menu"
                >
                  <span className="member-avatar" aria-hidden="true">
                    {initial}
                  </span>
                  <span className="member-chip-name">{displayName}</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                {menuOpen && (
                  <div className="members-dropdown" role="menu">
                    <div className="members-dropdown-header">
                      <strong>{profile?.full_name || user.email}</strong>
                      {profile?.batch_year && <span>Batch of {profile.batch_year}</span>}
                    </div>
                    {isApproved && (
                      <Link to="/directory" role="menuitem">
                        Alumni directory
                      </Link>
                    )}
                    <Link to={profile ? '/profile' : '/onboarding'} role="menuitem">
                      {profile ? 'My profile' : 'Complete onboarding'}
                    </Link>
                    {profile?.status === 'pending' && (
                      <Link to="/pending" role="menuitem">
                        Verification status
                      </Link>
                    )}
                    {canApprove && (
                      <Link to="/approvals" role="menuitem">
                        Approval queue
                      </Link>
                    )}
                    {isAdmin && (
                      <Link to="/admin" role="menuitem">
                        Committee admin
                      </Link>
                    )}
                    <button
                      type="button"
                      role="menuitem"
                      className="dropdown-signout"
                      onClick={handleSignOut}
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              className="site-menu-toggle"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="site-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              {drawerOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ================= MOBILE DRAWER ================= */}
        {drawerOpen && (
          <div id="site-drawer" className="site-drawer">
            <nav className="site-drawer-nav" aria-label="Mobile navigation">
              <NavItems onNavigate={() => setDrawerOpen(false)} />
            </nav>
            {!user && (
              <div className="site-drawer-actions">
                <Link
                  to="/login"
                  className="btn-header-signin"
                  onClick={() => setDrawerOpen(false)}
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="btn-header-join"
                  onClick={() => setDrawerOpen(false)}
                >
                  Join
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      <div id="main-content" className="site-main" tabIndex={-1}>
        {children}
      </div>

      {/* ================= DARK NAVY FOOTER ================= */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <Link to="/" className="footer-brand-link">
              <img src="/assets/logo/Logo.jpg" alt="" className="site-brand-crest" />
              <span className="site-brand-text">
                <span className="footer-brand-title">JNV Palair</span>
                <span className="footer-brand-sub">Alumni Association</span>
              </span>
            </Link>
            <p className="footer-desc">
              The alumni community of Jawahar Navodaya Vidyalaya, Palair.
            </p>
          </div>

          <div>
            <h2 className="footer-col-title">Association</h2>
            <ul className="footer-link-list">
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/events">Events</Link>
              </li>
              <li>
                <Link to="/careers">Careers &amp; guidance</Link>
              </li>
              <li>
                <Link to="/gallery">Photos &amp; videos</Link>
              </li>
              <li>
                <Link to="/memories">Memory wall</Link>
              </li>
              <li>
                <Link to="/announcements">Announcements</Link>
              </li>
              <li>
                <Link to="/give-back">Give Back</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-title">Policies</h2>
            <ul className="footer-link-list">
              <li>
                <Link to="/privacy">Privacy policy</Link>
              </li>
              <li>
                <Link to="/terms">Terms of use</Link>
              </li>
              <li>
                <Link to="/guidelines">Community guidelines</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <span>&copy; {new Date().getFullYear()} JNV Palair Alumni Association</span>
            <span className="footer-sep" aria-hidden="true">
              |
            </span>
            <span className="footer-handcrafted">
              Handcrafted with{' '}
              <Heart size={13} className="footer-heart" aria-hidden="true" />
              <span className="visually-hidden">love</span> by Navodayans, for
              Navodayans
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
