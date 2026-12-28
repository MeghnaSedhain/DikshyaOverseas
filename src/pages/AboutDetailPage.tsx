import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import TeamOrganizationSection from '../components/TeamOrganizationSection';
import {
  COMPANY_INFO,
  LEADERSHIP_TEAM,
  OFFICIAL_CERTIFICATES,
  type OfficialCertificate,
} from '../data/siteData';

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
  const [activeCert, setActiveCert] = useState<OfficialCertificate | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    if (activeCert) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  return (
    <section data-nav-theme="light" className="bg-white py-16 text-[#0D0C0C] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
            Who We Are
          </p>
          <h2 className="mt-4 font-display text-3xl font-medium leading-tight tracking-[-0.03em] sm:text-4xl">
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
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#0D0C0C] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#E31E24]"
          >
            Explore Our Services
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
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#E31E24]">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#2B2A29]">{COMPANY_INFO.mission}</p>
            </article>
            <article className="rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7] p-5">
              <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-[#736F6C]">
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

        {/* Official Licences & Certificates */}
        <div className="mt-20 border-t border-[#E5E5E3] pt-16">
          <div className="mb-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
              Verified Compliance
            </p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.03em] text-[#0D0C0C] sm:text-3xl">
              Licences & Certificates
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {OFFICIAL_CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveCert(cert)}
                className="group overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7] text-left transition-all duration-300 hover:border-[#E31E24] hover:shadow-lg cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-white p-3">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="border-t border-[#E5E5E3] p-5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#E31E24]">
                    {cert.numberLabel} {cert.number}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-medium text-[#0D0C0C]">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#63605E]">Issued {cert.issuedDate}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Preview */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white p-6 text-[#0D0C0C] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 rounded-full bg-[#ECECEB] p-2 text-[#0D0C0C] hover:bg-[#E31E24] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E31E24]">
                {activeCert.numberLabel} {activeCert.number}
              </p>
              <h4 className="mt-1 font-display text-xl font-medium">{activeCert.title}</h4>
              <p className="mt-1 mb-4 text-xs text-[#63605E]">
                {activeCert.authority} · Issued {activeCert.issuedDate}
              </p>
              <div className="max-h-[70vh] overflow-auto rounded-xl border border-[#E5E5E3] bg-[#F8F8F7] p-2">
                <img
                  src={activeCert.image}
                  alt={activeCert.title}
                  className="mx-auto max-h-[65vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function LeadershipContent() {
  const chairperson = LEADERSHIP_TEAM[0];
  const operationHead = LEADERSHIP_TEAM.find((m) => m.id === 'chiranjivee-karn');

  return (
    <section data-nav-theme="light" className="bg-white py-16 text-[#0D0C0C] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-16">
        {/* Leadership Intro */}
        <p className="mx-auto max-w-4xl text-base sm:text-lg leading-[1.8] text-[#2B2A29]">
          Dikshya Overseas’ leadership team comprises seasoned HR professionals dedicated to
          excellence. With vast industry experience and deep expertise, we uphold our core values,
          fostering a collaborative and growth-oriented environment. Our determining commitment
          ensures that our employees, partners, and clients flourish across the global labor market.
        </p>

        {/* Message from Ms. Dikshya */}
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-12 items-start gap-8 rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7] p-6 sm:p-9">
          {chairperson && (
            <div className="md:col-span-4 lg:col-span-3">
              <div className="aspect-[4/4.2] overflow-hidden rounded-xl bg-[#ECECEB]">
                <img
                  src={chairperson.image}
                  alt={chairperson.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          )}
          <div className="md:col-span-8 lg:col-span-9 space-y-4">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E31E24]">
              Chairperson&apos;s Note
            </span>
            <p className="text-[15px] leading-[1.78] text-[#474543]">
              “Behind every successful international career is an opportunity, a vision, and a
              trusted partner who believes in making dreams possible. At Dikshya Overseas, we
              believe that recruitment is more than connecting people with jobs; it is about
              creating opportunities, building trust, and shaping better futures. Our commitment is
              to bridge the gap between talented individuals and global employment opportunities
              through ethical practices, professional guidance, and a people-first approach. With a
              vision for excellence and a dedication to continuous growth, we strive to build
              lasting relationships with our candidates, clients, and international partners. Every
              journey we facilitate reflects our responsibility to deliver transparency,
              reliability, and quality at every step. As we continue to grow, our mission remains
              clear: to empower people, connect talent with opportunity, and create a positive
              impact across the global workforce.{' '}
              <strong className="font-semibold text-[#0D0C0C]">
                Together, let&apos;s turn opportunities into achievements and aspirations into
                reality.”
              </strong>
            </p>
            <div className="pt-2">
              <p className="font-display text-sm font-bold text-[#0D0C0C]">Dikshya Thapaliya</p>
              <p className="text-xs text-[#63605E]">Chairperson, {COMPANY_INFO.legalName}</p>
            </div>
          </div>
        </div>

        {/* Head of Operations' Note */}
        {operationHead && (
          <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-12 items-start gap-8 rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7] p-6 sm:p-9">
            <div className="md:col-span-4 lg:col-span-3 md:order-2">
              <div className="aspect-[4/4.2] overflow-hidden rounded-xl bg-[#ECECEB]">
                <img
                  src={operationHead.image}
                  alt={operationHead.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="md:col-span-8 lg:col-span-9 md:order-1 space-y-4">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E31E24]">
                Head of Operations&apos; Note
              </span>
              <p className="text-[15px] leading-[1.78] text-[#474543]">
                “Operational excellence is not just about delivering services; it is about ensuring
                that every journey is smooth, transparent, and built on trust. At Dikshya Overseas,
                we are committed to making international recruitment a reliable and seamless
                experience for both candidates and our global partners. We believe that every
                individual deserves proper guidance, clear communication, and professional support
                throughout their employment journey. Our operations are driven by efficiency,
                integrity, teamwork, and attention to detail. From initial consultation and
                documentation to coordination and final placement, we continuously work to maintain
                high standards and ensure that every process is handled with care and
                responsibility. With a strong focus on continuous improvement and service
                excellence, we aim to strengthen our global partnerships while creating meaningful
                employment opportunities for individuals seeking a better future.{' '}
                <strong className="font-semibold text-[#0D0C0C]">
                  Our priority is simple: delivering excellence through every step, every
                  connection, and every opportunity.”
                </strong>
              </p>
              <div className="pt-2">
                <p className="font-display text-sm font-bold text-[#0D0C0C]">
                  {operationHead.name}
                </p>
                <p className="text-xs text-[#63605E]">
                  Head of Operations, {COMPANY_INFO.legalName}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Executive Leadership Cards */}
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
                <h3 className="font-display text-base font-medium leading-snug">{member.name}</h3>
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

  const teamAside =
    section === 'team-organization' ? (
      <div className="flex flex-col items-start lg:items-end gap-4 rounded-2xl border border-white/12 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-md">
        <div className="flex -space-x-3">
          {LEADERSHIP_TEAM.map((member) => (
            <img
              key={member.id}
              src={member.image}
              alt={member.name}
              className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-[#0D0C0C]"
            />
          ))}
        </div>
        <div className="text-left lg:text-right">
          <div className="font-display text-xl sm:text-2xl font-medium text-white">
            52+ Specialists
          </div>
          <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-[#BDBAB6]">
            One Unified Kathmandu Team
          </p>
        </div>
      </div>
    ) : undefined;

  return (
    <PageTransition>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        subtitle={page.subtitle}
        breadcrumb={page.title}
        backgroundImage="/images/about-story.jpg"
        aside={teamAside}
      />
      {section === 'company' && <CompanyContent />}
      {section === 'leadership' && <LeadershipContent />}
      {section === 'team-organization' && <TeamOrganizationSection showHeader={false} />}
    </PageTransition>
  );
}
