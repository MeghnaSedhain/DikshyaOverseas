import React from 'react';
import { WHY_PILLARS } from '../data/siteData';
import { WordReveal, SectionFade, MaskImageReveal } from './MotionPrimitives';

export default function WhyDikshyaSection() {
  return (
    <section
      id="why-us"
      data-nav-theme="light"
      className="relative bg-white text-[#0D0C0C] py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro + Photo */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionFade>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#E31E24]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                  Why Dikshya Overseas
                </span>
              </div>
            </SectionFade>

            <WordReveal
              text="Built on Trust. Driven by Excellence."
              as="h2"
              className="font-display text-[clamp(2.1rem,4vw,3.5rem)] font-bold leading-[1.07] tracking-[-0.03em] text-[#0D0C0C]"
            />

            <SectionFade delay={0.12}>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#54514F]">
                Every successful international placement rests on clarity, thorough preparation, and
                accountability—for employers scaling critical teams and professionals building
                global careers.
              </p>
            </SectionFade>

            <MaskImageReveal
              src="/images/service-talent.jpg"
              alt="International professionals representing diverse technical disciplines"
              className="mt-9 aspect-[16/11] w-full rounded-2xl shadow-[0_24px_60px_-24px_rgba(13,12,12,0.22)]"
            />
          </div>

          {/* Right Editorial Pillar List */}
          <div className="lg:col-span-7 divide-y divide-[#E5E5E3]">
            {WHY_PILLARS.map((pillar, idx) => (
              <SectionFade
                key={pillar.id}
                delay={0.05 * idx}
                className="group py-8 first:pt-0 lg:first:pt-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8">
                  <span className="font-display text-2xl font-bold text-[#E31E24]/80 tabular-nums shrink-0 pt-0.5 transition-transform duration-300 group-hover:translate-x-1">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0D0C0C] tracking-[-0.02em]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-[15.5px] leading-[1.7] text-[#54514F] max-w-xl">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </SectionFade>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
