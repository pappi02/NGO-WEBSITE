import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import SEOHelmet from './components/SEOHelmet';
import ScrollToTop from './components/ScrollToTop';
import ProtectedRoute from './components/ProtectedRoute';
import ServiceWorker from './components/ServiceWorker';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ImpactPage from './pages/ImpactPage';
import WelfareImpactPage from './pages/WelfareImpactPage';
import EducationImpactPage from './pages/EducationImpactPage';
import CommunityImpactPage from './pages/CommunityImpactPage';
import EmpowermentImpactPage from './pages/EmpowermentImpactPage';
import GetInvolvedPage from './pages/GetInvolvedPage';
import ContactPage from './pages/ContactPage';
import DonatePage from './pages/DonatePage';
import BlogPage from './pages/BlogPage';
import EventsPage from './pages/EventsPage';
import TransparencyPage from './pages/TransparencyPage';
import FAQPage from './pages/FAQPage';
import AdminPage from './pages/AdminPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import CookiePolicyPage from './pages/CookiePolicyPage';
import './styles/animations.css';
import { SpeedInsights } from "@vercel/speed-insights/react";

function App() {
  return (
    <HelmetProvider>
      <AppContent />
      <ServiceWorker />
      <SpeedInsights debug={false} />
    </HelmetProvider>
  );
}

function AppContent() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="font-body bg-white dark:bg-gray-900">
      <SEOHelmet />
      {!isHomePage && <Navbar />}
      <main id="main-content" className={isHomePage ? "" : "pt-16"}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/impact/welfare" element={<WelfareImpactPage />} />
          <Route path="/impact/education" element={<EducationImpactPage />} />
          <Route path="/impact/community" element={<CommunityImpactPage />} />
          <Route path="/impact/empowerment" element={<EmpowermentImpactPage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/transparency" element={<TransparencyPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      <ScrollToTop />
    </div>
  );
}

export default App;
