import React from 'react';
import { Globe2, Building2, ShieldCheck } from 'lucide-react';
import { PARTNERSHIP_REGIONS, VERIFIED_STATS } from '../data/siteData';
import { WordReveal, SectionFade, AnimatedCounter } from './MotionPrimitives';

export default function ClientsAndStatsSection() {
  const numericStats = VERIFIED_STATS.filter((s) => typeof s.value === 'number');
  const qualitativeStats = VERIFIED_STATS.filter((s) => !s.value && s.qualitative);

  const marqueeItems = [...PARTNERSHIP_REGIONS, ...PARTNERSHIP_REGIONS];

  return (
    <section
      id="clients"
      data-nav-theme="light"
      className="relative bg-[#F8F8F7] text-[#0D0C0C] py-24 sm:py-32 border-t border-[#E7E7E5] overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Clientele / Partnerships */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <SectionFade>
            <div className="mb-5 inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#E31E24]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Clientele & Partnerships
              </span>
              <span className="h-[1px] w-7 bg-[#E31E24]" />
            </div>
          </SectionFade>
          <WordReveal
            text="Trusted Connections. Stronger Partnerships."
            as="h2"
            className="font-display text-[clamp(2.1rem,4.3vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0D0C0C]"
          />
          <SectionFade delay={0.12}>
            <p className="mt-5 text-[15.5px] leading-relaxed text-[#54514F]">
              Collaborating with international employers across the Gulf Cooperation Council and
              Malaysia to build dependable, long-term workforce relationships.
            </p>
          </SectionFade>
        </div>
      </div>

      {/* Horizontal Scrolling Partner Region Ribbon */}
      <div className="relative border-y border-[#E7E7E5] bg-white py-7 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10"
        />
        <div className="flex w-max animate-marquee-slow items-center gap-10">
          {marqueeItems.map((region, idx) => (
            <div
              key={`${region}-${idx}`}
              className="flex items-center gap-3 whitespace-nowrap text-sm sm:text-[15px] font-semibold tracking-[-0.01em] text-[#2B2A29]"
            >
              <Globe2 className="h-4 w-4 text-[#E31E24] shrink-0" />
              <span>{region}</span>
              <span className="ml-6 h-1.5 w-1.5 rounded-full bg-[#D4D2CF]/60" />
            </div>
          ))}
        </div>
      </div>

      {/* Note on Client Privacy / Confidentiality */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 mt-6 text-center">
        <p className="text-xs text-[#736F6C]">
          Individual client portfolios and verified partner emblems are shared directly during formal
          consultations in respect of partner confidentiality.
        </p>
      </div>

      {/* Verified Company Achievements & Metrics */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 mt-20 sm:mt-28">
        <SectionFade className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 border-b border-[#E5E5E3] pb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4D2CF] mb-2">
              Verified Benchmarks
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0D0C0C]">
              Measurable Focus. Transparent Standards.
            </h3>
          </div>
          <p className="text-xs text-[#736F6C] max-w-xs">
            Displaying verified metrics sourced directly from official Dikshya Overseas records.
          </p>
        </SectionFade>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {numericStats.map((stat, idx) => (
            <SectionFade
              key={stat.id}
              delay={idx * 0.08}
              className="rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7] p-7 transition-all duration-300 hover:border-[#E31E24]/45 hover:bg-white hover:shadow-[0_20px_50px_-24px_rgba(13,12,12,0.14)]"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-[#0D0C0C] tabular-nums">
                <AnimatedCounter target={stat.value ?? 0} suffix={stat.suffix} />
              </div>
              <p className="mt-3 text-sm font-semibold text-[#2B2A29]">{stat.label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#63605E]">{stat.note}</p>
            </SectionFade>
          ))}
        </div>

        {/* Qualitative Strengths Bar */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {qualitativeStats.map((item, idx) => {
            const Icon = idx === 0 ? Building2 : ShieldCheck;
            return (
              <SectionFade
                key={item.id}
                delay={0.2 + idx * 0.08}
                className="flex items-start gap-5 rounded-2xl border border-[#0D0C0C]/8 bg-[#0D0C0C] p-7 text-white"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E31E24]/18 text-[#F05A5F]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-2xl font-bold tracking-[-0.02em]">
                    {item.qualitative}
                  </div>
                  <p className="text-sm font-semibold text-[#D4D2CF] mt-0.5">{item.label}</p>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#BDBAB6] mt-1.5">
                    {item.note}
                  </p>
                </div>
              </SectionFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
