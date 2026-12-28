import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { MapPin, Plane, Building2, ChevronRight, ExternalLink } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Tilt3DCard from '../components/Tilt3DCard';
import { CLIENT_LOGOS, DESTINATIONS, COMPANY_INFO } from '../data/siteData';

const FLAG_IMAGES: Record<string, string> = {
  'saudi-arabia': '/flags/sa.svg',
  bahrain: '/flags/bh.svg',
  uae: '/flags/ae.svg',
  oman: '/flags/om.svg',
  kuwait: '/flags/kw.svg',
  qatar: '/flags/qa.svg',
  malaysia: '/flags/my.svg',
};

export default function DestinationDetailPage() {
  const { countryId } = useParams<{ countryId: string }>();
  const destination = DESTINATIONS.find((d) => d.id === countryId);

  if (!destination) {
    return <Navigate to="/destinations" replace />;
  }

  // Match official client logos belonging to this country
  const matchKey = destination.id === 'uae' ? 'UAE' : destination.name;
  const countryClients = CLIENT_LOGOS.filter(
    (logo) => logo.country.toLowerCase() === matchKey.toLowerCase()
  );

  const otherDestinations = DESTINATIONS.filter((d) => d.id !== destination.id);

  return (
    <PageTransition>
      {/* Dedicated Country Hero */}
      <section
        data-nav-theme="dark"
        className="relative overflow-hidden bg-[#0D0C0C] text-white pt-32 pb-20 sm:pt-40 sm:pb-24 border-b border-white/10"
      >
        <img
          src={destination.image}
          alt={`${destination.name} skyline`}
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0D0C0C]/82 via-[#0D0C0C]/68 to-[#0D0C0C]"
        />
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#999592]">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <Link to="/destinations" className="hover:text-white transition-colors">
              Destinations
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <span className="text-[#E6E4E1]">{destination.name}</span>
          </nav>

          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F] mb-4">
            {destination.regionLabel}
          </p>
          <h1 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em] text-white">
            {destination.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-[1.65] text-[#C4C1BD]">
            {destination.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-[#D4D2CF]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#E31E24]" />
              {destination.capital}
            </span>
            <span className="inline-flex items-center gap-2">
              <Plane className="h-4 w-4 text-[#E31E24]" />
              Kathmandu (KTM) to {destination.capital}
            </span>
          </div>
        </div>
      </section>

      {/* Country Overview & Sectors */}
      <section data-nav-theme="light" className="bg-white text-[#0D0C0C] py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Recruitment Corridor
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium leading-tight tracking-[-0.03em]">
                Connecting Nepali Talent With Employers in {destination.shortName}.
              </h2>
              <p className="text-[15.5px] leading-[1.75] text-[#54514F]">
                From requirement analysis and trade testing in Kathmandu to medical clearance,
                documentation, visa stamping, and post-deployment follow-up,{' '}
                {COMPANY_INFO.legalName} manages every step for partner organizations across{' '}
                {destination.name}.
              </p>

              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#736F6C] mb-3">
                  Key Focus Sectors
                </p>
                <div className="flex flex-wrap gap-2">
                  {destination.keySectors.map((sector) => (
                    <span
                      key={sector}
                      className="rounded-full border border-[#DFDFDC] bg-[#F8F8F7] px-4 py-1.5 text-xs font-semibold text-[#2B2A29]"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2181E]"
                >
                  Inquire for {destination.shortName}
                </Link>
                <Link
                  to="/process"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFDFDC] bg-white px-6 py-3 text-sm font-semibold text-[#0D0C0C] transition-colors hover:border-[#E31E24]"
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
                      src={destination.image}
                      alt={`${destination.capital}, ${destination.name}`}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0C]/70 via-transparent to-transparent" />
                    <div
                      style={{ transform: 'translateZ(20px)' }}
                      className="absolute bottom-4 left-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#E31E24]" />
                      {destination.capital} · {destination.coordinates[1].toFixed(2)}° N,{' '}
                      {destination.coordinates[0].toFixed(2)}° E
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos in This Country (only rendered authentically when logos exist) */}
      <section data-nav-theme="light" className="bg-[#F8F8F7] border-t border-[#E5E5E3] py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E31E24] mb-2">
                Trusted Employers
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#0D0C0C]">
                Partners in {destination.name}
              </h2>
            </div>
            <Link
              to="/clients"
              className="text-sm font-semibold text-[#E31E24] hover:underline"
            >
              View All Clients
            </Link>
          </div>

          {countryClients.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {countryClients.map((logo) => {
                const inner = (
                  <>
                    {logo.website && (
                      <ExternalLink
                        aria-hidden="true"
                        className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-[#9E9A96] opacity-40 transition-all duration-300 group-hover:text-[#E31E24] group-hover:opacity-100"
                      />
                    )}
                    <div className="flex h-14 w-full items-center justify-center">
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
                    key={logo.name}
                    href={logo.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Visit ${logo.name} official website`}
                    className="group relative flex flex-col items-center justify-between rounded-xl border border-[#E5E5E3] bg-white p-4 transition-all hover:border-[#E31E24]/50 hover:shadow-md"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={logo.name}
                    className="group relative flex flex-col items-center justify-between rounded-xl border border-[#E5E5E3] bg-white p-4 transition-all"
                    title={logo.name}
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex items-start gap-4 rounded-2xl border border-[#E5E5E3] bg-white p-6 max-w-2xl">
              <Building2 className="h-5 w-5 text-[#E31E24] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#0D0C0C]">
                  Active Recruitment Corridor — {destination.name}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#54514F]">
                  Contact our Kathmandu team to request client references, current sector
                  availability, and recruitment schedules for {destination.name}.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Explore Other Destination Countries */}
      <section data-nav-theme="light" className="bg-white border-t border-[#E5E5E3] py-16 sm:py-20">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#0D0C0C]">
              Other Destination Countries
            </h2>
            <Link
              to="/destinations"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-[#736F6C] hover:text-[#E31E24]"
            >
              Interactive Map
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {otherDestinations.map((other) => (
              <Link
                key={other.id}
                to={`/destinations/${other.id}`}
                className="group rounded-xl border border-[#E5E5E3] bg-[#F8F8F7] p-4 transition-all hover:border-[#E31E24] hover:bg-white"
              >
                <div className="mb-3">
                  {FLAG_IMAGES[other.id] && (
                    <img
                      src={FLAG_IMAGES[other.id]}
                      alt={`${other.name} flag`}
                      loading="lazy"
                      className="h-6 w-9 rounded-[4px] object-cover border border-black/10"
                    />
                  )}
                </div>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-[#736F6C]">
                  {other.capital}
                </p>
                <p className="mt-1 font-display text-sm font-medium text-[#0D0C0C] group-hover:text-[#E31E24] transition-colors">
                  {other.shortName}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
