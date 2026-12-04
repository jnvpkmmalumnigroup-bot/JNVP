import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import App, { AppRoutes } from '../App';

function renderRoute(route) {
  return render(
    <AuthProvider initialAuth={null}>
      <MemoryRouter initialEntries={[route]}>
        <AppRoutes />
      </MemoryRouter>
    </AuthProvider>
  );
}

describe('JNVP Alumni Portal — Reference UI Regression Suite', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('renders sticky header with 7 nav links, Sign in / Join CTAs, and mobile drawer', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = within(screen.getByRole('navigation', { name: 'Main' }));
    [
      'About',
      'Events',
      'Careers',
      'Gallery',
      'Memories',
      'Announcements',
      'Give Back',
      'Membership'
    ].forEach((label) => {
      expect(nav.getByRole('link', { name: label })).toBeInTheDocument();
    });

    const header = within(screen.getByRole('banner'));
    expect(header.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/login');
    expect(header.getByRole('link', { name: 'Join' })).toHaveAttribute('href', '/register');

    await user.click(header.getByRole('button', { name: /Open navigation menu/i }));
    const drawer = within(screen.getByRole('navigation', { name: 'Mobile navigation' }));
    expect(drawer.getByRole('link', { name: 'Careers' })).toBeInTheDocument();
    expect(drawer.getByRole('link', { name: 'Memories' })).toBeInTheDocument();

    await user.click(header.getByRole('button', { name: /Close navigation menu/i }));
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });

  it('renders all 6 homepage sections and interactive Navodaya Diaries reaction buttons', async () => {
    const user = userEvent.setup();
    render(<App />);

    // 1. Hero
    expect(
      screen.getByRole('heading', { level: 1, name: /JNV Palair Alumni Association/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Apply for membership/i })).toHaveAttribute(
      'href',
      '/register'
    );
    expect(screen.getByRole('link', { name: /Member sign in/i })).toHaveAttribute('href', '/login');

    // 2. Navodaya Diaries
    expect(screen.getByText(/You know you're from JNV Palair when/i)).toBeInTheDocument();
    const reactButtons = screen.getAllByRole('button', { name: /Same here!/i });
    expect(reactButtons.length).toBeGreaterThanOrEqual(6);
    expect(reactButtons[0]).toHaveAttribute('aria-pressed', 'false');
    await user.click(reactButtons[0]);
    expect(reactButtons[0]).toHaveAttribute('aria-pressed', 'true');

    // 3. Upcoming events & Announcements split
    expect(screen.getByRole('heading', { name: 'Upcoming events' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Announcements' })).toBeInTheDocument();
    expect(screen.getByText('JNV Palair Alumni Meet 2026')).toBeInTheDocument();

    // 4. Careers & guidance showcase
    expect(screen.getByText('Navodayans helping Navodayans')).toBeInTheDocument();
    expect(screen.getByText('Latest openings from alumni')).toBeInTheDocument();
    expect(screen.getByText('Rural Health Fellowship (6 months)')).toBeInTheDocument();

    // 5. Membership CTA band
    expect(screen.getByText('Are you a JNV Palair alumnus?')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'How membership works' })).toHaveAttribute(
      'href',
      '/membership/apply'
    );

    // 6. What members can do + Footer
    expect(screen.getByText('What members can do')).toBeInTheDocument();
    expect(screen.getByText('Alumni directory')).toBeInTheDocument();
    expect(screen.getByText('Digital alumni ID')).toBeInTheDocument();
    expect(screen.getByText('Verified membership')).toBeInTheDocument();
    expect(screen.getByText('Privacy first')).toBeInTheDocument();

    const footer = within(screen.getByRole('contentinfo'));
    expect(footer.getByText(/Handcrafted with/i)).toBeInTheDocument();
    expect(footer.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute('href', '/privacy');
  });

  it('supports Careers tabs and opportunity type filter pills on /careers', async () => {
    const user = userEvent.setup();
    renderRoute('/careers');

    expect(screen.getByRole('heading', { level: 1, name: /Careers & guidance/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Volunteer' }));
    expect(
      screen.getByText('Volunteer maths tutors for Navodaya entrance coaching')
    ).toBeInTheDocument();
    expect(screen.queryByText('Rural Health Fellowship (6 months)')).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Requests from members' }));
    expect(screen.getByText('The requests board is for members')).toBeInTheDocument();
  });

  it('supports Gallery Albums & Videos/Links tabs on /gallery and Album lightbox', async () => {
    const user = userEvent.setup();
    const { unmount } = renderRoute('/gallery');

    expect(screen.getByText('Alumni Meet 2025, Palair campus')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Videos & links/i }));
    expect(screen.getByText('Share a video or folder')).toBeInTheDocument();
    unmount();

    renderRoute('/gallery/albums/alumni-meet-2025-palair');
    expect(screen.getByText('Alumni Meet 2025, Palair campus')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /View Alumni Reunion Grand Gathering/i }));
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: /Close preview/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders /memories tag filtering and /membership/apply 5-step flow', async () => {
    const user = userEvent.setup();
    const { unmount } = renderRoute('/memories');

    expect(screen.getByRole('heading', { level: 1, name: 'The memory wall' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Mess & food' }));
    expect(screen.getByText(/never memorised the class timetable/i)).toBeInTheDocument();
    unmount();

    renderRoute('/membership/apply');
    expect(screen.getByRole('heading', { level: 1, name: 'Become a member' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Start my application' })).toHaveAttribute(
      'href',
      '/register'
    );
  });
});
