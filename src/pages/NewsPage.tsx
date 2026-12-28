import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import NewsSection from '../components/NewsSection';
import FinalCtaSection from '../components/FinalCtaSection';

export default function NewsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Updates & Perspectives"
        title="Stories, Insights & Global Updates."
        subtitle="Corporate announcements, workforce preparation insights, and perspectives from Dikshya Overseas."
        breadcrumb="News & Media"
        backgroundImage="/images/about-story.jpg"
      />
      <NewsSection showHeader={false} />
      <FinalCtaSection />
    </PageTransition>
  );
}
