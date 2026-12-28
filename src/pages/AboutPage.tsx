import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import AboutSection from '../components/AboutSection';
import WhyDikshyaSection from '../components/WhyDikshyaSection';
import FinalCtaSection from '../components/FinalCtaSection';

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="About Dikshya Overseas"
        title="Bridging Talent and Opportunity Across Borders."
        subtitle="Founded in Kathmandu with a commitment to ethical, transparent international recruitment and long-term global partnerships."
        breadcrumb="About Us"
        backgroundImage="/images/about-story.jpg"
      />
      <AboutSection showHeader={false} />
      <WhyDikshyaSection />
      <FinalCtaSection />
    </PageTransition>
  );
}
