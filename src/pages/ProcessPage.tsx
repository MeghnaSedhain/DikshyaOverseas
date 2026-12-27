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
        subtitle="A structured, transparent six-stage recruitment workflow ensuring alignment, compliance, and lasting post-placement support."
        breadcrumb="Our Process"
        backgroundImage="/images/service-training.jpg"
      />
      <ProcessTimelineSection />
      <WhyDikshyaSection />
      <FinalCtaSection />
    </PageTransition>
  );
}
