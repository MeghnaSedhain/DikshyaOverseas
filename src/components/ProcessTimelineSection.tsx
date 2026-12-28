import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RECRUITMENT_PROCESS } from '../data/siteData';
import { WordReveal, SectionFade } from './MotionPrimitives';
import OrbitalBrand3D from './OrbitalBrand3D';

export default function ProcessTimelineSection({ showHeader = true }: { showHeader?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      data-nav-theme="dark"
      className={`relative bg-[#0D0C0C] text-white ${
        showHeader ? 'py-24 sm:py-32' : 'py-16 sm:py-24'
      } overflow-hidden`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {showHeader ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16 sm:mb-20">
            <div className="lg:col-span-7 max-w-2xl">
              <SectionFade>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-[#E31E24]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F]">
                    Our Process
                  </span>
                </div>
              </SectionFade>
              <WordReveal
                text="From Opportunity to Achievement."
                as="h2"
                className="font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
              />
              <SectionFade delay={0.12}>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#ADAAA6]">
                  A structured, transparent twelve-stage journey from initial client approach
                  through post-deployment support.
                </p>
              </SectionFade>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <OrbitalBrand3D />
            </div>
          </div>
        ) : (
          <div className="flex justify-center mb-14">
            <OrbitalBrand3D />
          </div>
        )}

        {/* Desktop Horizontal Progressive Timeline + Mobile Vertical Timeline */}
        <div ref={containerRef} className="relative">
          {/* Desktop Horizontal Connecting Rail */}
          <div className="hidden lg:block absolute top-[22px] left-0 right-0 h-[2px] bg-white/12 rounded-full">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-[#D4D2CF] via-[#E31E24] to-[#F05A5F] rounded-full"
              style={{ scaleX: progressScale }}
            />
          </div>

          {/* Mobile Vertical Connecting Rail */}
          <div className="lg:hidden absolute top-0 bottom-0 left-[19px] w-[2px] bg-white/12 rounded-full">
            <motion.div
              className="w-full h-full origin-top bg-gradient-to-b from-[#D4D2CF] via-[#E31E24] to-[#F05A5F] rounded-full"
              style={{ scaleY: progressScale }}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {RECRUITMENT_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="relative pl-12 lg:pl-0"
              >
                {/* Node Circle */}
                <div className="absolute left-0 top-0 lg:relative lg:mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E31E24]/60 bg-[#0D0C0C] text-xs font-bold text-[#F05A5F] shadow-[0_0_24px_-6px_rgba(227,30,36,0.65)]">
                  {stage.step}
                </div>

                {/* Stage Content */}
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5 h-full transition-colors duration-300 hover:border-[#E31E24]/45 hover:bg-white/[0.05]">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D4D2CF] mb-1.5">
                    {stage.subtitle}
                  </p>
                  <h3 className="font-display text-base sm:text-[17px] font-bold text-white leading-snug mb-2">
                    {stage.title}
                  </h3>
                  <p className="text-[13px] leading-[1.62] text-[#BDBAB6]">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
