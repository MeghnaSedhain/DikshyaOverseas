import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { INDUSTRIES } from '../data/siteData';
import { WordReveal } from './MotionPrimitives';
import Tilt3DCard from './Tilt3DCard';

const FEATURED_IDS = [
  'construction',
  'oil-gas',
  'transport',
  'shipping',
  'health-sector',
  'operation-maintenance',
  'facility-management',
  'manufacturing',
];

export default function IndustriesSection({
  showHeader = true,
  showDirectory = true,
  preview = false,
}: {
  showHeader?: boolean;
  showDirectory?: boolean;
  preview?: boolean;
}) {
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleIds = preview ? FEATURED_IDS.slice(0, 4) : FEATURED_IDS;
  const featuredIndustries = visibleIds.map((id) => INDUSTRIES.find((i) => i.id === id)!).filter(
    Boolean
  );

  return (
    <section
      id="industries"
      data-nav-theme="dark"
      className={`relative bg-[#0A0909] text-white ${
        showHeader ? 'py-16 sm:py-28 lg:py-32 border-t border-white/[0.06]' : 'py-14 sm:py-24'
      } overflow-hidden`}
    >
      {/* Subtle overhead ambient vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(227,30,36,0.1),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {showHeader && (
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-14">
            <div className="max-w-2xl">
              <div className="mb-5">
                <span className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                  Industries We Serve
                </span>
              </div>
              <WordReveal
                text="Connecting Talent Across Industries."
                as="h2"
                className="font-display text-[clamp(2.2rem,4.5vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white"
              />
            </div>

            <p className="max-w-md text-[15.5px] sm:text-[16px] leading-[1.7] text-[#ADAAA6]">
              Specialized recruitment spanning 14 essential global sectors, from major infrastructure
              and energy projects to hospitality, healthcare, and modern manufacturing.
            </p>
          </div>
        )}

        {/* Asymmetric Dark Photographic Gallery (Homepage preview only) */}
        {!showDirectory && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {featuredIndustries.map((industry, idx) => {
            const spanClasses = preview
              ? [
                  'lg:col-span-7 aspect-[16/10]',
                  'lg:col-span-5 aspect-[16/10]',
                  'lg:col-span-5 aspect-[16/10]',
                  'lg:col-span-7 aspect-[16/10]',
                ][idx]
              : [
                  'lg:col-span-7 aspect-[16/10]',
                  'lg:col-span-5 aspect-[16/10]',
                  'lg:col-span-4 aspect-[4/3]',
                  'lg:col-span-4 aspect-[4/3]',
                  'lg:col-span-4 aspect-[4/3]',
                  'lg:col-span-5 aspect-[16/10]',
                  'lg:col-span-4 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto',
                  'lg:col-span-3 aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto',
                ][idx];

            const isHovered = hoveredId === industry.id;

            return (
              <Tilt3DCard
                key={industry.id}
                maxTilt={7}
                className={`min-h-0 w-full ${spanClasses}`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredId(industry.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => navigate(`/industries/${industry.id}`)}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="group relative h-full w-full overflow-hidden rounded-2xl bg-[#161515] ring-1 ring-white/10 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31E24] transition-shadow duration-500 hover:ring-[#E31E24]/55"
                >
                  <img
                    src={industry.image}
                    alt={industry.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 will-change-transform"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0909]/92 via-[#0A0909]/35 to-[#0A0909]/10 transition-colors duration-500 group-hover:from-[#0A0909]/95 group-hover:via-[#0A0909]/58" />

                  <div
                    style={{ transform: 'translateZ(26px)' }}
                    className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex flex-col justify-end"
                  >
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <span className="block text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#D4D2CF] mb-1.5">
                          {industry.category}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-medium text-white leading-snug">
                          {industry.name}
                        </h3>
                      </div>
                    </div>

                    <p
                      className={`mt-2 text-xs sm:text-[13px] leading-relaxed text-[#E6E4E1] transition-all duration-400 overflow-hidden ${
                        isHovered
                          ? 'max-h-20 opacity-100'
                          : 'max-h-14 opacity-85 sm:max-h-12 sm:opacity-75'
                      }`}
                    >
                      {industry.description}
                    </p>
                  </div>
                </button>
              </Tilt3DCard>
            );
          })}
        </div>
        )}

        {/* Explore More CTA on Homepage Preview */}
        {preview && (
          <div className="mt-12 flex justify-center">
            <Link
              to="/industries"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0D0C0C] transition-all duration-300 hover:bg-[#E31E24] hover:text-white"
            >
              Explore More Industries
            </Link>
          </div>
        )}

        {/* Balanced 4-Column Photographic 14-Industry Grid (Row 1: 2 featured wide + 3 rows of 4) */}
        {showDirectory && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F] mb-3">
                  Complete Sector Coverage
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-medium tracking-[-0.03em] text-white leading-tight">
                  All 14 Industries Served by Dikshya Overseas
                </h2>
              </div>
              <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#D4D2CF]">
                14 Active Sectors
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {INDUSTRIES.map((ind, idx) => {
                const isLead = idx < 2;
                return (
                  <Link
                    key={ind.id}
                    to={`/industries/${ind.id}`}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#141313] transition-all duration-300 hover:border-[#E31E24]/55 hover:bg-[#191616] hover:shadow-[0_24px_56px_-26px_rgba(227,30,36,0.38)] ${
                      isLead ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#1F1E1E] ${
                        isLead ? 'aspect-[16/10] lg:aspect-[16/9]' : 'aspect-[16/10]'
                      }`}
                    >
                      <img
                        src={ind.image}
                        alt={ind.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141313]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[10.5px] font-semibold tabular-nums text-white backdrop-blur-sm">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5 space-y-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F05A5F]">
                        {ind.category}
                      </span>
                      <h3
                        className={`font-display font-medium leading-snug text-white group-hover:text-[#F05A5F] transition-colors ${
                          isLead ? 'text-xl sm:text-[22px]' : 'text-[17px]'
                        }`}
                      >
                        {ind.name}
                      </h3>
                      <p className="text-[14.5px] sm:text-[15px] leading-[1.68] text-[#A8A4A0] pt-0.5">
                        {ind.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
