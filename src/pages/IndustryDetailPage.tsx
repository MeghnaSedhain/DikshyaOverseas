import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Check, ChevronRight, MapPin } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Tilt3DCard from '../components/Tilt3DCard';
import { COMPANY_INFO, DESTINATIONS, INDUSTRIES } from '../data/siteData';

export default function IndustryDetailPage() {
  const { industryId } = useParams<{ industryId: string }>();
  const industryIndex = INDUSTRIES.findIndex((i) => i.id === industryId);
  const industry = industryIndex >= 0 ? INDUSTRIES[industryIndex] : undefined;

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  const sectorNumber = String(industryIndex + 1).padStart(2, '0');
  const topMarkets = industry.marketIds
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const otherIndustries = INDUSTRIES.filter((i) => i.id !== industry.id);

  return (
    <PageTransition>
      {/* Dedicated Industry Hero */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden bg-[#0D0C0C] text-white pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 border-b border-white/10"
      >
        <img
          src={industry.image}
          alt={industry.name}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0D0C0C]/82 via-[#0D0C0C]/68 to-[#0D0C0C]"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-5 sm:mb-6 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-[#999592]">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
            <Link to="/industries" className="hover:text-white transition-colors">
              Industries
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
            <span className="text-[#E6E4E1] break-words">{industry.name}</span>
          </nav>

          <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F] mb-4">
            Sector {sectorNumber} · {industry.category}
          </p>
          <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.35rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white">
            {industry.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-[1.65] text-[#C4C1BD]">
            {industry.description}
          </p>
        </div>
      </section>

      {/* Sector Overview + 3D Photograph + Key Roles */}
      <section data-nav-theme="light" className="bg-white text-[#0D0C0C] py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Sector Overview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight tracking-[-0.03em]">
                Dedicated Workforce Solutions for {industry.name}.
              </h2>
              <p className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[#4A4745]">
                {industry.overview}
              </p>
              <p className="text-[15px] leading-[1.72] text-[#63605E]">
                Every deployment is managed end to end by {COMPANY_INFO.legalName} from Kathmandu
                under Department of Foreign Employment Licence No. {COMPANY_INFO.licenceNo}.
              </p>

              <div className="pt-2 flex flex-col min-[430px]:flex-row flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2181E]"
                >
                  Request {industry.name} Talent
                </Link>
                <Link
                  to="/process"
                  className="inline-flex items-center justify-center rounded-full border border-[#DFDFDC] bg-white px-6 py-3 text-sm font-semibold text-[#0D0C0C] transition-colors hover:border-[#E31E24]"
                >
                  View 6-Step Process
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Tilt3DCard maxTilt={6}>
                <div className="overflow-hidden rounded-2xl border border-[#E5E5E3] bg-[#0D0C0C] shadow-[0_30px_70px_-28px_rgba(13,12,12,0.28)]">
                  <div className="relative aspect-[16/10] w-full">
                    <img
                      src={industry.image}
                      alt={industry.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0C]/65 via-transparent to-transparent" />
                    <span
                      style={{ transform: 'translateZ(20px)' }}
                      className="absolute bottom-4 left-5 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm"
                    >
                      {industry.category}
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>

          {/* Key Roles Recruited */}
          <div className="border-t border-[#E5E5E3] pt-14">
            <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24] mb-3">
              Talent Profiles
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0D0C0C] mb-8">
              Key Roles We Recruit
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {industry.keyRoles.map((role, idx) => (
                <div
                  key={role}
                  className="flex items-center gap-3 rounded-xl border border-[#E5E5E3] bg-[#F8F8F7] px-4 py-3.5 transition-colors hover:border-[#E31E24]/50 hover:bg-white"
                >
                  <span className="text-[11px] font-semibold tabular-nums text-[#E31E24]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm font-medium text-[#1E1D1C]">{role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Screening & Readiness + Top Destination Markets */}
      <section data-nav-theme="light" className="bg-[#F8F8F7] border-t border-[#E5E5E3] py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Quality & Readiness
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0D0C0C]">
                Screening & Pre Departure Standards
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {industry.readinessPoints.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-2xl border border-[#E5E5E3] bg-white p-5"
                  >
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E31E24]/10 text-[#E31E24]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <p className="text-[15px] leading-[1.68] text-[#474543]">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Active Corridors
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0D0C0C]">
                Key Destination Markets
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {topMarkets.map((market) => (
                  <Link
                    key={market.id}
                    to={`/destinations/${market.id}`}
                    className="group flex items-center gap-3 rounded-xl border border-[#E5E5E3] bg-white p-4 transition-all hover:border-[#E31E24] hover:shadow-sm"
                  >
                    <MapPin className="h-4 w-4 text-[#E31E24] shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-sm font-medium text-[#0D0C0C] group-hover:text-[#E31E24] transition-colors truncate">
                        {market.name}
                      </span>
                      <span className="block text-[11px] text-[#736F6C]">{market.capital}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Industries */}
      <section data-nav-theme="light" className="bg-white border-t border-[#E5E5E3] py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0D0C0C]">
              Explore Other Industries
            </h2>
            <Link
              to="/industries"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#736F6C] hover:text-[#E31E24]"
            >
              All 14 Sectors
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5">
            {otherIndustries.map((other) => (
              <Link
                key={other.id}
                to={`/industries/${other.id}`}
                className="group rounded-xl border border-[#E5E5E3] bg-[#F8F8F7] p-4 transition-all hover:border-[#E31E24] hover:bg-white"
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#736F6C]">
                  {other.category}
                </span>
                <span className="mt-1 block text-sm font-medium text-[#0D0C0C] group-hover:text-[#E31E24] transition-colors leading-snug">
                  {other.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
