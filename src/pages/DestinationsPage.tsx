import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import GlobalDestinationsMap from '../components/GlobalDestinationsMap';
import { DESTINATIONS } from '../data/siteData';

export default function DestinationsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Global Footprint"
        title="Connecting Opportunities Across Borders."
        subtitle="Direct recruitment corridors linking Nepal with trusted employers across seven nations in the Gulf Cooperation Council and Malaysia."
        breadcrumb="Destinations"
        backgroundImage="/images/dest-saudi.jpg"
      />
      <GlobalDestinationsMap showHeader={false} />

      {/* Clean White 7-Country Directory linking to dedicated pages */}
      <section data-nav-theme="light" className="bg-white text-[#0D0C0C] py-20 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-[12.5px] sm:text-[13.5px] font-semibold uppercase tracking-[0.22em] text-[#E31E24] mb-3">
              Dedicated Country Pages
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#0D0C0C]">
              Explore Each Destination
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESTINATIONS.map((dest) => (
              <Link
                key={dest.id}
                to={`/destinations/${dest.id}`}
                className="group overflow-hidden rounded-2xl border border-[#DFDFDC] bg-[#F8F8F7] transition-all duration-300 hover:border-[#E31E24]/50 hover:shadow-[0_24px_60px_-28px_rgba(13,12,12,0.18)] flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={`${dest.name} skyline`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0C]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                    <MapPin className="h-3.5 w-3.5 text-[#E31E24]" />
                    {dest.capital}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#736F6C]">
                      {dest.regionLabel}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[#0D0C0C] mt-1 group-hover:text-[#E31E24] transition-colors">
                      {dest.name}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.7] text-[#54514F]">
                      {dest.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#E31E24]">
                    View {dest.shortName} Page
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
