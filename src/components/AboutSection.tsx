import React from 'react';
import { useNavigate } from 'react-router-dom';
import { COMPANY_INFO } from '../data/siteData';
import { WordReveal, SectionFade, MaskImageReveal } from './MotionPrimitives';
import Scroll3DStage from './Scroll3DStage';

export default function AboutSection({ showHeader = true }: { showHeader?: boolean }) {
  const navigate = useNavigate();

  return (
    <section
      id="about"
      data-nav-theme="light"
      className={`relative bg-white text-[#0D0C0C] ${
        showHeader ? 'py-16 sm:py-28 lg:py-36' : 'py-14 sm:py-24'
      } overflow-hidden`}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left: Concise Brand Introduction */}
          <div id="company" className="scroll-mt-24 lg:col-span-6">
            {showHeader && (
              <>
                <SectionFade>
                  <div className="mb-5">
                    <span className="text-[13px] sm:text-[14px] font-bold uppercase tracking-[0.24em] text-[#E31E24]">
                      Who We Are
                    </span>
                  </div>
                </SectionFade>

                <WordReveal
                  text="Bridging Talent and Opportunity Across Borders."
                  as="h2"
                  className="font-display text-[clamp(2.25rem,4.5vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0D0C0C]"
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
            </SectionFade>

            <SectionFade delay={0.22}>
              <div className="mt-8 sm:mt-9 flex flex-col min-[430px]:flex-row flex-wrap items-stretch min-[430px]:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/about/company')}
                  className="inline-flex items-center justify-center rounded-full bg-[#0D0C0C] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#E31E24] cursor-pointer"
                >
                  About Our Company
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="inline-flex items-center justify-center rounded-full border border-[#D4D2CF] px-7 py-3.5 text-sm font-semibold text-[#0D0C0C] transition-all duration-300 hover:border-[#E31E24] hover:text-[#E31E24] cursor-pointer"
                >
                  Explore Services
                </button>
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
