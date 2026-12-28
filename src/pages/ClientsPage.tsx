import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import ClientsAndStatsSection from '../components/ClientsAndStatsSection';
import WhyDikshyaSection from '../components/WhyDikshyaSection';
import FinalCtaSection from '../components/FinalCtaSection';

export default function ClientsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Clientele & Trust"
        title="Trusted Connections. Stronger Partnerships."
        subtitle="Working alongside reputable international employers across the Gulf Cooperation Council and Malaysia with verified service benchmarks."
        breadcrumb="Clients"
        backgroundImage="/images/hero-skyline.jpg"
      />
      <ClientsAndStatsSection showHeader={false} />
      <WhyDikshyaSection />
      <FinalCtaSection />
    </PageTransition>
  );
}
