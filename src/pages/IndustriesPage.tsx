import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import IndustriesSection from '../components/IndustriesSection';
import FinalCtaSection from '../components/FinalCtaSection';

export default function IndustriesPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Sector Expertise"
        title="Connecting Talent Across 14 Industries."
        subtitle="Specialized international recruitment covering construction, energy, manufacturing, hospitality, healthcare, transport, maritime, and more."
        breadcrumb="Industries"
        backgroundImage="/images/ind-construction.jpg"
      />
      <IndustriesSection showHeader={false} />
      <FinalCtaSection />
    </PageTransition>
  );
}
