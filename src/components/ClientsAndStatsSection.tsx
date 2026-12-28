import React, { useState } from 'react';
import { CLIENT_LOGOS, VERIFIED_STATS } from '../data/siteData';
import { WordReveal, SectionFade, AnimatedCounter } from './MotionPrimitives';

const COUNTRIES_FILTER = ['All', 'Saudi Arabia', 'Bahrain', 'UAE', 'Oman'];

export default function ClientsAndStatsSection({ showHeader = true }: { showHeader?: boolean }) {
  const [filter, setFilter] = useState('All');

  const filteredLogos =
    filter === 'All' ? CLIENT_LOGOS : CLIENT_LOGOS.filter((logo) => logo.country === filter);

  const marqueeItems = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      id="clients"
      data-nav-theme="light"
      className={`relative bg-[#F8F8F7] text-[#0D0C0C] ${
        showHeader ? 'py-24 sm:py-32 border-t border-[#E7E7E5]' : 'py-14 sm:py-20'
      } overflow-hidden`}
    >
      {showHeader && (
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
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
                Proud to serve leading hospitality, construction, energy, retail, logistics, and
                security organizations across Saudi Arabia, Bahrain, UAE, Oman, and Kuwait.
              </p>
            </SectionFade>
          </div>
        </div>
      )}

      {/* Official Client Logo Infinite Scrolling Gallery */}
      <div className="relative border-y border-[#E7E7E5] bg-white py-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10"
        />
        <div className="flex w-max animate-marquee-slow items-center gap-12">
          {marqueeItems.map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="flex h-16 w-36 shrink-0 items-center justify-center p-2 transition-transform duration-300 hover:scale-105"
              title={`${logo.name} (${logo.country})`}
            >
              <img
                src={logo.image}
                alt={logo.name}
                loading="lazy"
                className="max-h-12 max-w-full object-contain opacity-85 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Filterable Client Logo Wall (shown clearly on /clients when showHeader=false) */}
      {!showHeader && (
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 mt-14">
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {COUNTRIES_FILTER.map((country) => (
              <button
                key={country}
                type="button"
                onClick={() => setFilter(country)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  filter === country
                    ? 'bg-[#0D0C0C] text-white'
                    : 'border border-[#DFDFDC] bg-white text-[#54514F] hover:border-[#E31E24] hover:text-[#0D0C0C]'
                }`}
              >
                {country}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredLogos.map((logo) => (
              <div
                key={`${logo.country}-${logo.name}`}
                className="group flex flex-col items-center justify-between rounded-xl border border-[#E5E5E3] bg-white p-4 transition-all hover:border-[#E31E24]/50 hover:shadow-md"
              >
                <div className="flex h-16 w-full items-center justify-center">
                  <img
                    src={logo.image}
                    alt={logo.name}
                    loading="lazy"
                    className="max-h-12 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#7E7A77] text-center">
                  {logo.country}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Official Company Counter Benchmarks from dikshyaoverseas.com */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 mt-20 sm:mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 border-b border-[#E5E5E3] pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E31E24] mb-2">
              Official Benchmarks
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0D0C0C]">
              Key Figures Published by Dikshya Overseas
            </h3>
          </div>
          <p className="text-xs text-[#736F6C] max-w-xs">
            Sourced directly from official counters on dikshyaoverseas.com.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {VERIFIED_STATS.map((stat) => (
            <div
              key={stat.id}
              className="rounded-2xl border border-[#E5E5E3] bg-white p-6 sm:p-7 transition-all duration-300 hover:border-[#E31E24]/45 hover:shadow-[0_20px_50px_-24px_rgba(13,12,12,0.14)]"
            >
              <div className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#0D0C0C] tabular-nums">
                <AnimatedCounter target={stat.value ?? 0} suffix={stat.suffix} />
              </div>
              <p className="mt-2.5 text-sm font-semibold text-[#2B2A29]">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#63605E]">{stat.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
