import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { CLIENT_LOGOS, VERIFIED_STATS } from '../data/siteData';
import { WordReveal, SectionFade } from './MotionPrimitives';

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
              <div className="mb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                  Clientele & Partnerships
                </span>
              </div>
            </SectionFade>
            <WordReveal
              text="Trusted Connections. Stronger Partnerships."
              as="h2"
              className="font-display text-[clamp(2.1rem,4.3vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#0D0C0C]"
            />
          </div>
        </div>
      )}

      {/* Official Client Logo Infinite Scrolling Gallery (Home page only) */}
      {showHeader && (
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
            {marqueeItems.map((logo, idx) => {
              const content = (
                <img
                  src={logo.image}
                  alt={logo.name}
                  loading="lazy"
                  className="max-h-12 max-w-full object-contain opacity-85 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                />
              );
              return logo.website ? (
                <a
                  key={`${logo.name}-${idx}`}
                  href={logo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-16 w-36 shrink-0 items-center justify-center p-2 transition-transform duration-300 hover:scale-105"
                  title={`Visit ${logo.name}`}
                  aria-label={`Visit ${logo.name} official website`}
                >
                  {content}
                </a>
              ) : (
                <div
                  key={`${logo.name}-${idx}`}
                  className="flex h-16 w-36 shrink-0 items-center justify-center p-2 transition-transform duration-300 hover:scale-105"
                  title={logo.name}
                >
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Filterable Client Logo Wall (shown clearly on /clients when showHeader=false) */}
      {!showHeader && (
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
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
            {filteredLogos.map((logo) => {
              const cardInner = (
                <>
                  {logo.website && (
                    <ExternalLink
                      aria-hidden="true"
                      className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-[#9E9A96] opacity-40 transition-all duration-300 group-hover:text-[#E31E24] group-hover:opacity-100"
                    />
                  )}
                  <div className="flex h-16 w-full items-center justify-center">
                    <img
                      src={logo.image}
                      alt={logo.name}
                      loading="lazy"
                      className="max-h-12 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-2.5 text-center text-xs font-semibold leading-snug text-[#1E1D1C] transition-colors group-hover:text-[#E31E24]">
                    {logo.name}
                  </span>
                </>
              );
              return logo.website ? (
                <a
                  key={`${logo.country}-${logo.name}`}
                  href={logo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Visit ${logo.name} official website`}
                  className="group relative flex flex-col items-center justify-between rounded-xl border border-[#E5E5E3] bg-white p-4 transition-all hover:border-[#E31E24]/50 hover:shadow-md"
                >
                  {cardInner}
                </a>
              ) : (
                <div
                  key={`${logo.country}-${logo.name}`}
                  className="group relative flex flex-col items-center justify-between rounded-xl border border-[#E5E5E3] bg-white p-4 transition-all"
                >
                  {cardInner}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Official Company Counter Benchmarks (Homepage only to avoid duplicating on /clients) */}
      {showHeader && (
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 mt-20 sm:mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 border-b border-[#E5E5E3] pb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E31E24] mb-2">
              Our Track Record
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0D0C0C]">
              Our Impact in Numbers
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#63605E]">
              A closer look at our global reach, achievements, and commitment to excellence.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-6">
          {VERIFIED_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className={`rounded-2xl border border-[#E5E5E3] bg-white p-4 sm:p-7 min-w-0 ${
                idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'
              } ${idx === VERIFIED_STATS.length - 1 ? 'col-span-2 lg:col-span-3' : ''}`}
            >
              <div className="font-display text-[1.35rem] min-[420px]:text-2xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.04em] text-[#0D0C0C] tabular-nums leading-tight">
                {stat.display ?? `${(stat.value ?? 0).toLocaleString()}${stat.suffix ?? ''}`}
              </div>
              <p className="mt-2.5 text-sm font-semibold text-[#2B2A29]">{stat.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#63605E]">{stat.note}</p>
            </div>
          ))}
        </div>
      </div>
      )}
    </section>
  );
}
