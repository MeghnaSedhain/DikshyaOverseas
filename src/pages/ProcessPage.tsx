import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import ProcessTimelineSection from '../components/ProcessTimelineSection';
import OrbitalBrand3D from '../components/OrbitalBrand3D';

export default function ProcessPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="How We Work"
        title="From Opportunity to Achievement."
        subtitle="A structured, transparent six-stage recruitment workflow from initial client consultation through post-deployment support."
        breadcrumb="Our Process"
        backgroundImage="/images/service-training.jpg"
        aside={<OrbitalBrand3D size="lg" />}
      />
      <ProcessTimelineSection showHeader={false} />
    </PageTransition>
  );
}
