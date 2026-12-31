import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Users, Network, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import WhyDikshyaSection from '../components/WhyDikshyaSection';

const ABOUT_SECTIONS = [
  {
    to: '/about/company',
    eyebrow: 'Company Profile',
    title: 'The Company',
    description:
      'Explore our mission, vision, core values, corporate registration details, and official government licences & certificates.',
    icon: Building2,
  },
  {
    to: '/about/leadership',
    eyebrow: 'Executive Team',
    title: 'Leadership',
    description:
      'Read messages from our Chairperson and Head of Operations, and meet the executives guiding our global partnerships.',
    icon: Users,
  },
  {
    to: '/about/team-organization',
    eyebrow: 'Our Structure',
    title: 'Team & Organization',
    description:
      'See how our Kathmandu specialists, recruitment operations, and human resources divisions work together end to end.',
    icon: Network,
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="About Dikshya Overseas"
        title="Built on Purpose. Guided by People."
        subtitle="Founded in Kathmandu with a commitment to ethical, transparent international recruitment and long term global partnerships."
        breadcrumb="About Us"
        backgroundImage="/images/about-story.jpg"
      />

      <section data-nav-theme="light" className="bg-[#F8F8F7] py-16 text-[#0D0C0C] sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ABOUT_SECTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5E5E3] bg-white p-7 transition-all duration-300 hover:border-[#E31E24]/60 hover:shadow-[0_24px_60px_-28px_rgba(13,12,12,0.16)]"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E5E3] bg-[#F8F8F7] text-[#E31E24] transition-colors group-hover:border-[#E31E24] group-hover:bg-[#E31E24] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#736F6C]">
                      {item.eyebrow}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.02em] text-[#0D0C0C] group-hover:text-[#E31E24] transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#54514F]">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#E31E24]">
                    Explore {item.title}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <WhyDikshyaSection />
    </PageTransition>
  );
}
