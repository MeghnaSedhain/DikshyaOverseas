import React from 'react';
import PageTransition from '../components/PageTransition';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import AppleGlobeShowcase from '../components/AppleGlobeShowcase';
import IndustriesSection from '../components/IndustriesSection';
import ServicesSection from '../components/ServicesSection';
import ClientsAndStatsSection from '../components/ClientsAndStatsSection';
import ProcessTimelineSection from '../components/ProcessTimelineSection';
import FinalCtaSection from '../components/FinalCtaSection';

export default function HomePage() {
  return (
    <PageTransition>
      {/* Dark Chapter: Cinematic Video Hero */}
      <HeroSection />

      {/* White Chapter: Brand Introduction with 3D Rotating Photography */}
      <AboutSection />

      {/* Dark Chapters: Pinned 3D Scroll-Rotating Globe & Industries */}
      <AppleGlobeShowcase />
      <IndustriesSection />

      {/* White Chapters: Services with 3D Perspective Stages & Clientele */}
      <ServicesSection />
      <ClientsAndStatsSection />

      {/* Dark Chapter: Recruitment Process */}
      <ProcessTimelineSection />

      {/* Dark Chapter: Closing Call to Action */}
      <FinalCtaSection />
    </PageTransition>
  );
}
