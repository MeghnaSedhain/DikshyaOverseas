import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import TeamOrganizationSection from '../components/TeamOrganizationSection';
import FinalCtaSection from '../components/FinalCtaSection';
import { COMPANY_INFO, LEADERSHIP_TEAM } from '../data/siteData';

type AboutSection = 'company' | 'leadership' | 'team-organization';

const PAGE_CONTENT: Record<AboutSection, { eyebrow: string; title: string; subtitle: string }> = {
  company: {
    eyebrow: 'About Dikshya Overseas',
    title: 'The Company',
    subtitle:
      'Get to know our purpose, values, and commitment to connecting skilled professionals with trusted international employers.',
  },
  leadership: {
    eyebrow: 'Our People',
    title: 'Leadership',
    subtitle:
      'Meet the leaders bringing recruitment experience, operational expertise, and a people-first approach to every partnership.',
  },
  'team-organization': {
    eyebrow: 'Our People',
    title: 'Team & Organization',
    subtitle:
      'See how our leadership, recruitment operations, and human resources teams work together to support candidates and employers.',
  },
};

function CompanyContent() {
  return (
    <section data-nav-theme="light" className="bg-white py-16 text-[#0D0C0C] sm:py-24">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
            Who We Are
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
            Connecting talent with opportunity across borders.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[#474543]">
            {COMPANY_INFO.companyIntro}
          </p>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#63605E]">
            {COMPANY_INFO.companyDetail}
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {COMPANY_INFO.coreValues.map((value) => (
              <span
                key={value}
                className="rounded-full border border-[#DFDFDC] bg-[#F8F8F7] px-3 py-1 text-xs font-medium text-[#2B2A29]"
              >
                {value}
              </span>
            ))}
          </div>
          <Link
            to="/services"
            className="mt-8 inline-flex items-center gap-2 border-b border-[#0D0C0C] pb-1 text-sm font-semibold transition-colors hover:border-[#E31E24] hover:text-[#E31E24]"
          >
            Explore Our Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="space-y-5">
          <img
            src="/images/about-story.jpg"
            alt="Dikshya Overseas team collaborating at its Kathmandu office"
            className="aspect-[16/10] w-full rounded-2xl object-cover"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7] p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E31E24]">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#2B2A29]">{COMPANY_INFO.mission}</p>
            </article>
            <article className="rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7] p-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#736F6C]">
                Our Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#2B2A29]">{COMPANY_INFO.vision}</p>
            </article>
          </div>
          <div className="rounded-2xl border border-[#E5E5E3] p-5 text-sm text-[#54514F]">
            <p className="font-semibold text-[#0D0C0C]">{COMPANY_INFO.legalName}</p>
            <p className="mt-2">{COMPANY_INFO.address}</p>
            <p className="mt-1">
              Registration No. {COMPANY_INFO.registrationNo} · Licence No. {COMPANY_INFO.licenceNo}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function LeadershipContent() {
  return (
    <section data-nav-theme="light" className="bg-white py-16 text-[#0D0C0C] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LEADERSHIP_TEAM.map((member) => (
            <article
              key={member.id}
              className="group overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7]"
            >
              <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#ECECEB]">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h2 className="font-display text-base font-bold leading-snug">{member.name}</h2>
                <p className="mt-1 text-sm text-[#63605E]">{member.role}</p>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#E31E24] hover:underline"
                  >
                    LinkedIn <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutDetailPage({ section }: { section: AboutSection }) {
  const page = PAGE_CONTENT[section];

  return (
    <PageTransition>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
        breadcrumb={page.title}
        backgroundImage="/images/about-story.jpg"
      />
      {section === 'company' && <CompanyContent />}
      {section === 'leadership' && <LeadershipContent />}
      {section === 'team-organization' && <TeamOrganizationSection showHeader={false} />}
      <FinalCtaSection />
    </PageTransition>
  );
}
