import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Compass, Users, Building2, ShieldCheck, ExternalLink, X } from 'lucide-react';
import {
  COMPANY_INFO,
  LEADERSHIP_TEAM,
  OFFICIAL_CERTIFICATES,
  type OfficialCertificate,
} from '../data/siteData';
import { WordReveal, SectionFade, MaskImageReveal, APPLE_EASE } from './MotionPrimitives';
import Scroll3DStage from './Scroll3DStage';

type StoryTab = 'company' | 'leadership' | 'certificates';

const STORY_TABS: { id: StoryTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'company', label: 'The Company', icon: Building2 },
  { id: 'leadership', label: 'Leadership', icon: Users },
  { id: 'certificates', label: 'Licences & Certificates', icon: ShieldCheck },
];

export default function AboutSection({ showHeader = true }: { showHeader?: boolean }) {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const [activeTab, setActiveTab] = useState<StoryTab>('company');
  const [activeCert, setActiveCert] = useState<OfficialCertificate | null>(null);

  useEffect(() => {
    if (hash === '#company') setActiveTab('company');
    if (hash === '#leadership') setActiveTab('leadership');
  }, [hash]);

  return (
    <section
      id="about"
      data-nav-theme="light"
      className={`relative bg-white text-[#0D0C0C] ${
        showHeader ? 'py-24 sm:py-32 lg:py-36' : 'py-16 sm:py-24'
      } overflow-hidden`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left: Official Company Typography */}
          <div id="company" className="scroll-mt-24 lg:col-span-6">
            {showHeader && (
              <>
                <SectionFade>
                  <div className="mb-5 flex items-center gap-3">
                    <span className="h-[1px] w-8 bg-[#E31E24]" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                      Who We Are
                    </span>
                  </div>
                </SectionFade>

                <WordReveal
                  text="Bridging Talent and Opportunity Across Borders."
                  as="h2"
                  className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0D0C0C]"
                />
              </>
            )}

            <SectionFade delay={0.14}>
              <p
                className={`${
                  showHeader ? 'mt-7' : 'mt-0'
                } text-lg sm:text-[19px] leading-[1.68] text-[#474543] max-w-xl`}
              >
                {COMPANY_INFO.companyIntro}
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#63605E] max-w-xl">
                {COMPANY_INFO.companyDetail}
              </p>
            </SectionFade>

            {/* Core Values Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {COMPANY_INFO.coreValues.map((value) => (
                <span
                  key={value}
                  className="rounded-full border border-[#DFDFDC] bg-[#F8F8F7] px-3 py-1 text-xs font-medium text-[#2B2A29]"
                >
                  {value}
                </span>
              ))}
            </div>

            <SectionFade delay={0.22}>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0D0C0C] border-b border-[#0D0C0C] pb-1 transition-colors hover:border-[#E31E24] hover:text-[#E31E24] cursor-pointer"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#736F6C]">
                  {COMPANY_INFO.tagline}
                </span>
              </div>
            </SectionFade>
          </div>

          {/* Right: 3D Rotating Kathmandu HQ Photograph */}
          <div className="lg:col-span-6">
            <div className="relative">
              <Scroll3DStage direction="right" intensity={0.9}>
                <MaskImageReveal
                  src="/images/about-story.jpg"
                  alt="Dikshya Overseas executives collaborating inside a glass-walled Kathmandu office"
                  className="aspect-[16/11] w-full rounded-2xl shadow-[0_32px_80px_-28px_rgba(13,12,12,0.28)]"
                />
              </Scroll3DStage>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#63605E]">
                <span className="font-medium text-[#0D0C0C]">
                  Licence No. {COMPANY_INFO.licenceNo}
                </span>
                <span>{COMPANY_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Official Company Tabs: The Company / Leadership / Licences & Certificates */}
        <div className="mt-20 border-t border-[#E4E4E2] pt-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            {/* Tab Selector */}
            <div
              role="tablist"
              aria-label="Company story sections"
              className="flex flex-wrap gap-2 lg:flex-col lg:w-72 shrink-0"
            >
              {STORY_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={tab.id === 'leadership' ? 'leadership' : undefined}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#0D0C0C] text-white shadow-sm'
                        : 'text-[#54514F] hover:bg-[#ECECEB] hover:text-[#0D0C0C]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 transition-colors ${
                        isActive ? 'text-[#E31E24]' : 'text-[#7E7A77] group-hover:text-[#0D0C0C]'
                      }`}
                    />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Panel Content */}
            <div className="flex-1 min-h-[180px]">
              <AnimatePresence mode="wait">
                {activeTab === 'company' && (
                  <motion.div
                    key="company"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className="grid grid-cols-1 gap-8 sm:grid-cols-2"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E31E24] mb-2">
                        Our Mission
                      </p>
                      <p className="text-[16px] leading-[1.65] text-[#0D0C0C] font-medium">
                        {COMPANY_INFO.mission}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#736F6C] mb-2">
                        Our Vision
                      </p>
                      <p className="text-[16px] leading-[1.65] text-[#474543]">
                        {COMPANY_INFO.vision}
                      </p>
                    </div>
                    <div className="sm:col-span-2 rounded-xl border border-[#E5E5E3] bg-[#F8F8F7] p-5 flex items-start gap-3">
                      <Compass className="h-5 w-5 text-[#E31E24] shrink-0 mt-0.5" />
                      <p className="text-sm leading-relaxed text-[#54514F]">
                        {COMPANY_INFO.valuesText}
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'leadership' && (
                  <motion.div
                    key="leadership"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                  >
                    {LEADERSHIP_TEAM.map((member) => (
                      <div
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
                        <div className="p-4">
                          <h3 className="font-display text-sm font-bold text-[#0D0C0C] leading-snug">
                            {member.name}
                          </h3>
                          <p className="text-xs text-[#63605E] mt-0.5">{member.role}</p>
                          {member.linkedin && (
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#E31E24] hover:underline"
                            >
                              LinkedIn
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'certificates' && (
                  <motion.div
                    key="certificates"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-5"
                  >
                    {OFFICIAL_CERTIFICATES.map((cert) => (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => setActiveCert(cert)}
                        className="group overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7] text-left transition-all hover:border-[#E31E24] hover:shadow-lg cursor-pointer"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-white p-2">
                          <img
                            src={cert.image}
                            alt={cert.title}
                            loading="lazy"
                            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-4 border-t border-[#E5E5E3]">
                          <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#E31E24]">
                            {cert.numberLabel} {cert.number}
                          </p>
                          <h3 className="font-display text-sm font-bold text-[#0D0C0C] mt-1">
                            {cert.title}
                          </h3>
                          <p className="text-[11px] text-[#63605E] mt-1">Issued {cert.issuedDate}</p>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Official Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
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
              <h4 className="font-display text-xl font-bold mt-1">{activeCert.title}</h4>
              <p className="text-xs text-[#63605E] mt-1 mb-4">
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
