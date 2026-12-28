import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import ServicesSection from '../components/ServicesSection';
import ClientsAndStatsSection from '../components/ClientsAndStatsSection';
import FinalCtaSection from '../components/FinalCtaSection';

export default function ServicesPage() {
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
