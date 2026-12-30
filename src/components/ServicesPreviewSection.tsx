import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data/siteData';
import { WordReveal } from './MotionPrimitives';
import Tilt3DCard from './Tilt3DCard';

const SERVICE_ROUTES: Record<string, string> = {
  recruitment: '/services/recruitment',
  'talent-sourcing': '/services/talent-sourcing',
  'training-hub': '/services/training-hub',
};

/**
 * Concise homepage Services overview: strictly presents the 3 core services
 * linking directly to their dedicated detail pages.
 */
export default function ServicesPreviewSection() {
  return (
    <section
      id="services"
      data-nav-theme="light"
      className="relative bg-white text-[#0D0C0C] py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-14">
          <div className="max-w-2xl">
            <span className="block mb-4 text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
              Our Services
            </span>
            <WordReveal
              text="Three Core Pillars."
              as="h2"
              className="font-display text-[clamp(2.2rem,4.5vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0D0C0C]"
            />
          </div>

          <Link
            to="/services"
            className="group inline-flex items-center gap-2 self-start sm:self-auto text-sm font-semibold text-[#0D0C0C] border-b border-[#0D0C0C] pb-1 transition-colors hover:border-[#E31E24] hover:text-[#E31E24]"
          >
            View All Services
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <Tilt3DCard key={service.id} maxTilt={6} className="h-full">
              <Link
                to={SERVICE_ROUTES[service.id] ?? '/services'}
                style={{ transformStyle: 'preserve-3d' }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#F8F8F7] transition-all duration-300 hover:border-[#E31E24]/50 hover:shadow-[0_28px_64px_-28px_rgba(13,12,12,0.2)]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0C]/55 via-transparent to-transparent" />
                  <span
                    style={{ transform: 'translateZ(20px)' }}
                    className="absolute bottom-4 left-5 font-display text-3xl font-bold tracking-[-0.04em] text-white/90"
                  >
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-1 items-center p-6">
                  <h3 className="font-display text-xl font-medium leading-snug text-[#0D0C0C] group-hover:text-[#E31E24] transition-colors">
                    {service.title}
                  </h3>
                </div>
              </Link>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
}
