import React from 'react';
import PageTransition from '../components/PageTransition';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import AppleGlobeShowcase from '../components/AppleGlobeShowcase';
import IndustriesSection from '../components/IndustriesSection';
import ServicesPreviewSection from '../components/ServicesPreviewSection';
import ClientsAndStatsSection from '../components/ClientsAndStatsSection';
import ProcessTimelineSection from '../components/ProcessTimelineSection';
import FinalCtaSection from '../components/FinalCtaSection';

export default function HomePage() {
  return (
    <PageTransition>
      {/* Dark Chapter: Cinematic Video Hero */}
      <HeroSection />

      {/* White Chapter: Brand Introduction with 3D Rotating Photography */}
      <AboutSection showTabs={false} />

      {/* Dark Chapters: Pinned 3D Scroll-Rotating Globe & Industries */}
      <AppleGlobeShowcase />
      <IndustriesSection showDirectory={false} preview />

      {/* White Chapters: Concise Services Overview & Clientele */}
      <ServicesPreviewSection />
      <ClientsAndStatsSection />

      {/* Dark Chapter: Recruitment Process */}
      <ProcessTimelineSection />

      {/* Dark Chapter: Closing Call to Action */}
      <FinalCtaSection />
    </PageTransition>
  );
}
