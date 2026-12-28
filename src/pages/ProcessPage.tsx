import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import ProcessTimelineSection from '../components/ProcessTimelineSection';
import WhyDikshyaSection from '../components/WhyDikshyaSection';
import FinalCtaSection from '../components/FinalCtaSection';

export default function ProcessPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="How We Work"
        title="From Opportunity to Achievement."
        subtitle="A structured, transparent twelve-stage recruitment workflow from initial client approach through post-deployment support."
        breadcrumb="Our Process"
        backgroundImage="/images/service-training.jpg"
      />
      <ProcessTimelineSection showHeader={false} />
      <WhyDikshyaSection />
      <FinalCtaSection />
    </PageTransition>
  );
}
