import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import './styles/portal.css';
import './styles/layout.css';
import './styles/sections.css';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import CareersPage from './pages/CareersPage';
import OpportunityDetailPage from './pages/OpportunityDetailPage';
import GalleryPage from './pages/GalleryPage';
import AlbumDetailPage from './pages/AlbumDetailPage';
import MemoriesPage from './pages/MemoriesPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import GiveBackPage from './pages/GiveBackPage';
import MembershipPage from './pages/MembershipPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PolicyPage from './pages/PolicyPage';
import OnboardingPage from './pages/OnboardingPage';
import PendingPage from './pages/PendingPage';
import ProfilePage from './pages/ProfilePage';
import DirectoryPage from './pages/DirectoryPage';
import ApprovalsPage from './pages/ApprovalsPage';
import AdminPage from './pages/AdminPage';
import PrivacyPage from './pages/PrivacyPage';
import NotFoundPage from './pages/NotFoundPage';

export function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/careers/opportunities/:id" element={<OpportunityDetailPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/albums/:id" element={<AlbumDetailPage />} />
        <Route path="/memories" element={<MemoriesPage />} />
        <Route path="/announcements" element={<AnnouncementsPage />} />
        <Route path="/give-back" element={<GiveBackPage />} />
        <Route path="/membership/apply" element={<MembershipPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<PolicyPage type="terms" />} />
        <Route path="/guidelines" element={<PolicyPage type="guidelines" />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/pending" element={<PendingPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/directory" element={<DirectoryPage />} />
        <Route path="/approvals" element={<ApprovalsPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}

export default function App({ initialAuth = null }) {
  return (
    <AuthProvider initialAuth={initialAuth}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
