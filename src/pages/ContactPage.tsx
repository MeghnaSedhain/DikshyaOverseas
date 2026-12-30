import React from 'react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Get in Touch"
        title="Let's Build Your Global Workforce Together."
        subtitle="Connect directly with our Kathmandu team for employer partnerships, international staffing requests, or candidate inquiries, protected by Google reCAPTCHA."
        breadcrumb="Contact"
        backgroundImage="/images/cta-skyline.jpg"
      />
      <ContactSection />
    </PageTransition>
  );
}
