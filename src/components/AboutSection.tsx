import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Compass, Users, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { WordReveal, SectionFade, MaskImageReveal, APPLE_EASE } from './MotionPrimitives';

type StoryTab = 'company' | 'leadership' | 'team';

const STORY_TABS: { id: StoryTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'company', label: 'The Company', icon: Building2 },
  { id: 'leadership', label: 'Leadership', icon: Compass },
  { id: 'team', label: 'Team & Organization', icon: Users },
];

export default function AboutSection() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<StoryTab>('company');

  return (
    <section
      id="about"
      data-nav-theme="light"
      className="relative bg-white text-[#0D0C0C] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left: Editorial Typography */}
          <div className="lg:col-span-6">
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

            <SectionFade delay={0.14}>
              <p className="mt-7 text-lg sm:text-[19px] leading-[1.68] text-[#474543] max-w-xl">
                Dikshya Overseas is committed to delivering exceptional recruitment services,
                connecting businesses with capable professionals and creating meaningful
                international employment opportunities.
              </p>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#63605E] max-w-xl">
                Headquartered at Tilganga Marg near Tribhuvan International Airport in Kathmandu,
                we combine over a decade of cumulative leadership and HR experience with transparent
                ethical standards across seven international destination markets.
              </p>
            </SectionFade>

            <SectionFade delay={0.22}>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0D0C0C] border-b border-[#0D0C0C] pb-1 transition-colors hover:border-[#E31E24] hover:text-[#E31E24] cursor-pointer"
                >
                  Discover Our Story
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#736F6C]">
                  {COMPANY_INFO.secondaryTagline}
                </span>
              </div>
            </SectionFade>
          </div>

          {/* Right: Cinematic Mask-Reveal Image */}
          <div className="lg:col-span-6">
            <div className="relative">
              <MaskImageReveal
                src="/images/about-story.jpg"
                alt="Dikshya Overseas executives collaborating inside a glass-walled Kathmandu office"
                className="aspect-[16/11] w-full rounded-2xl shadow-[0_32px_80px_-28px_rgba(13,12,12,0.28)]"
              />
              {/* Subtle editorial caption bar */}
              <div className="mt-4 flex items-center justify-between text-xs text-[#63605E]">
                <span className="font-medium text-[#0D0C0C]">Kathmandu Headquarters</span>
                <span>Tilganga Marg, Airport · Nepal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Company Story Tabs: The Company / Leadership / Team & Organization */}
        <SectionFade delay={0.18} className="mt-20 border-t border-[#E4E4E2] pt-12">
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
            <div className="flex-1 lg:max-w-3xl min-h-[150px]">
              <AnimatePresence mode="wait">
                {activeTab === 'company' && (
                  <motion.div
                    key="company"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: APPLE_EASE }}
                    className="grid grid-cols-1 gap-8 sm:grid-cols-2"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D2CF] mb-2">
                        Our Vision
                      </p>
                      <p className="text-[17px] font-medium leading-[1.6] text-[#0D0C0C]">
                        {COMPANY_INFO.vision}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E31E24] mb-2">
                        Our Mission
                      </p>
                      <p className="text-[15.5px] leading-[1.68] text-[#54514F]">
                        {COMPANY_INFO.mission}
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
                    transition={{ duration: 0.4, ease: APPLE_EASE }}
                    className="space-y-4"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E31E24]">
                      Executive Direction
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#0D0C0C]">
                      {COMPANY_INFO.chairperson}{' '}
                      <span className="font-normal text-[#63605E]">— {COMPANY_INFO.chairpersonRole}</span>
                    </h3>
                    <p className="text-[15.5px] leading-[1.7] text-[#54514F]">
                      Founded through passion, dedication, and collective industry experience under
                      the leadership of {COMPANY_INFO.chairperson}, Dikshya Overseas guides every
                      client and candidate engagement with integrity, accountability, and a
                      long-term view of sustainable human capital development.
                    </p>
                  </motion.div>
                )}

                {activeTab === 'team' && (
                  <motion.div
                    key="team"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: APPLE_EASE }}
                    className="space-y-4"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E31E24]">
                      Seasoned HR Professionals
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#0D0C0C]">
                      Structured Around Precision & Accountability
                    </h3>
                    <p className="text-[15.5px] leading-[1.7] text-[#54514F]">
                      Our organization brings together experienced specialists across client
                      consultation, talent acquisition, technical screening, documentation
                      compliance, pre-departure orientation, and post-placement support—working in
                      concert to maintain punctual delivery and clear communication at every stage.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </SectionFade>
      </div>
    </section>
  );
}
