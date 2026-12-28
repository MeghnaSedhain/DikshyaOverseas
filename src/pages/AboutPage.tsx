import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import AboutSection from '../components/AboutSection';
import TeamOrganizationSection from '../components/TeamOrganizationSection';
import WhyDikshyaSection from '../components/WhyDikshyaSection';
import FinalCtaSection from '../components/FinalCtaSection';
import { scrollToSection } from '../components/SmoothScroll';

export default function AboutPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const frame = window.requestAnimationFrame(() => scrollToSection(hash, -96));
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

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
      <TeamOrganizationSection />
      <WhyDikshyaSection />
      <FinalCtaSection />
    </PageTransition>
  );
}
