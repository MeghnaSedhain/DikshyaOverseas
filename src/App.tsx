import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import SmoothScroll, { scrollToTopInstant } from './components/SmoothScroll';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AboutDetailPage from './pages/AboutDetailPage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import IndustriesPage from './pages/IndustriesPage';
import IndustryDetailPage from './pages/IndustryDetailPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ClientsPage from './pages/ClientsPage';
import ProcessPage from './pages/ProcessPage';
import ContactPage from './pages/ContactPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) scrollToTopInstant();
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/company" element={<AboutDetailPage section="company" />} />
        <Route path="/about/leadership" element={<AboutDetailPage section="leadership" />} />
        <Route
          path="/about/team-organization"
          element={<AboutDetailPage section="team-organization" />}
        />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/destinations/:countryId" element={<DestinationDetailPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/industries/:industryId" element={<IndustryDetailPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route
          path="/services/recruitment"
          element={<ServiceDetailPage serviceId="recruitment" />}
        />
        <Route
          path="/services/talent-sourcing"
          element={<ServiceDetailPage serviceId="talent-sourcing" />}
        />
        <Route
          path="/services/training-hub"
          element={<ServiceDetailPage serviceId="training-hub" />}
        />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SmoothScroll>
          <div className="relative min-h-screen bg-[#0D0C0C] text-[#0D0C0C]">
            <ScrollProgress />
            <ScrollManager />
            <Navbar />

            <main>
              <AnimatedRoutes />
            </main>

            <Footer />
          </div>
        </SmoothScroll>
      </BrowserRouter>
    </MotionConfig>
  );
}
