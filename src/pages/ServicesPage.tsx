import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import ServicesSection from '../components/ServicesSection';
import ClientsAndStatsSection from '../components/ClientsAndStatsSection';
import FinalCtaSection from '../components/FinalCtaSection';
import { scrollToSection } from '../components/SmoothScroll';

export default function ServicesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const frame = window.requestAnimationFrame(() => scrollToSection(hash, -96));
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <PageTransition>
      <PageHero
        eyebrow="What We Do"
        title="Recruitment, Sourcing & Training Under One Roof."
        subtitle="End-to-end human resources solutions designed to streamline international hiring and prepare professionals for tomorrow's opportunities."
        breadcrumb="Services"
        backgroundImage="/images/service-recruitment.jpg"
      />
      <ServicesSection showHeader={false} />
      <ClientsAndStatsSection />
      <FinalCtaSection />
    </PageTransition>
  );
}
