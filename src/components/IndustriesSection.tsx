import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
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

export default function IndustriesSection({ showHeader = true }: { showHeader?: boolean }) {
  const navigate = useNavigate();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showAllDirectory, setShowAllDirectory] = useState(true);

  const featuredIndustries = FEATURED_IDS.map((id) => INDUSTRIES.find((i) => i.id === id)!).filter(
    Boolean
  );

  return (
    <section
      id="industries"
      data-nav-theme="dark"
      className={`relative bg-[#0A0909] text-white ${
        showHeader ? 'py-24 sm:py-32 border-t border-white/[0.06]' : 'py-16 sm:py-24'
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
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#D4D2CF]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D4D2CF]">
                  Industries We Serve
                </span>
              </div>
              <WordReveal
                text="Connecting Talent Across Industries."
                as="h2"
                className="font-display text-[clamp(2.2rem,4.5vw,3.85rem)] font-bold leading-[1.06] tracking-[-0.03em] text-white"
              />
            </div>

            <p className="max-w-md text-[15px] leading-relaxed text-[#ADAAA6]">
              Specialized recruitment spanning 14 essential global sectors—from major infrastructure
              and energy projects to hospitality, healthcare, and modern manufacturing.
            </p>
          </div>
        )}

        {/* Asymmetric Dark Photographic Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {featuredIndustries.map((industry, idx) => {
            const spanClasses = [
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
                className={`min-h-[240px] ${spanClasses}`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredId(industry.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => navigate('/contact')}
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
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                          {industry.name}
                        </h3>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:border-[#E31E24] group-hover:bg-[#E31E24] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <p
                      className={`mt-2 text-xs sm:text-[13px] leading-relaxed text-[#E6E4E1] transition-all duration-400 overflow-hidden ${
                        isHovered ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0 sm:max-h-12 sm:opacity-75'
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

        {/* Dark Hairline 14-Industry Directory */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#141313]/70 p-6 sm:p-8 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F05A5F]">
                Complete Sector Coverage
              </p>
              <h3 className="font-display text-xl font-bold text-white mt-1">
                All 14 Industries Served by Dikshya Overseas
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowAllDirectory((prev) => !prev)}
              className="text-xs font-semibold text-[#ADAAA6] hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
            >
              {showAllDirectory ? 'Compact View' : 'Expand All'}
            </button>
          </div>

          {showAllDirectory && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-1">
              {INDUSTRIES.map((ind, idx) => (
                <Link
                  key={ind.id}
                  to="/contact"
                  className="group flex items-center justify-between border-b border-white/10 py-3 text-sm font-medium text-[#E2E0DD] transition-colors hover:border-[#E31E24] hover:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-[10.5px] font-semibold text-[#84807D] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {ind.name}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#E31E24] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
