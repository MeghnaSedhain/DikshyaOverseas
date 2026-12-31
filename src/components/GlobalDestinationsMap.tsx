import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, Geometry } from 'geojson';
import worldAtlas from 'world-atlas/countries-110m.json';
import { MapPin } from 'lucide-react';
import { COMPANY_INFO, DESTINATIONS } from '../data/siteData';
import { WordReveal, SectionFade, APPLE_EASE } from './MotionPrimitives';
import Tilt3DCard from './Tilt3DCard';

const MAP_WIDTH = 860;
const MAP_HEIGHT = 480;

export default function GlobalDestinationsMap({ showHeader = true }: { showHeader?: boolean }) {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(DESTINATIONS[0].id);

  const selected = useMemo(
    () => DESTINATIONS.find((d) => d.id === selectedId) ?? DESTINATIONS[0],
    [selectedId]
  );

  // Accurate world country geometry via d3-geo + world-atlas (110m TopoJSON)
  const { countries, pathGenerator, projection, nepalPoint, destPoints } = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{ countries: GeometryCollection }>;
    const geo = feature(topo, topo.objects.countries);

    // Focus map gracefully across North Africa / Middle East / South Asia / Southeast Asia
    const proj = geoNaturalEarth1()
      .center([69, 21.5])
      .scale(690)
      .translate([MAP_WIDTH * 0.5, MAP_HEIGHT * 0.53]);

    const pg = geoPath().projection(proj);

    const ktm = proj(COMPANY_INFO.headquartersCoords) ?? [0, 0];

    const points = DESTINATIONS.map((dest) => {
      const pt = proj(dest.coordinates) ?? [0, 0];
      // Build a graceful curved quadratic arc from Kathmandu to destination
      const mx = (ktm[0] + pt[0]) / 2;
      const my = (ktm[1] + pt[1]) / 2;
      const dx = pt[0] - ktm[0];
      const dy = pt[1] - ktm[1];
      const dist = Math.hypot(dx, dy);
      const lift = Math.min(dist * 0.24, 58);
      const arcPath = `M ${ktm[0].toFixed(1)} ${ktm[1].toFixed(1)} Q ${mx.toFixed(1)} ${(
        my - lift
      ).toFixed(1)} ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`;
      return { dest, x: pt[0], y: pt[1], arcPath };
    });

    return {
      countries: geo.features as Feature<Geometry>[],
      pathGenerator: pg,
      projection: proj,
      nepalPoint: { x: ktm[0], y: ktm[1] },
      destPoints: points,
    };
  }, []);

  const destIsoSet = useMemo(() => new Set(DESTINATIONS.map((d) => d.isoNumeric)), []);

  // Small Gulf nations (Bahrain/Qatar) benefit from explicit crisp point markers even at 110m scale
  const nepalIso = '524';
  void projection;

  return (
    <section
      id="destinations"
      data-nav-theme="dark"
      className={`relative bg-[#0D0C0C] text-white ${
        showHeader ? 'py-24 sm:py-32' : 'py-14 sm:py-20'
      } overflow-hidden`}
    >
      {/* Subtle atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(227,30,36,0.12),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        {showHeader && (
          <div className="max-w-3xl mb-10 sm:mb-16">
            <SectionFade>
              <div className="mb-5">
                <span className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F]">
                  Global Destinations
                </span>
              </div>
            </SectionFade>
            <WordReveal
              text="Connecting Opportunities Across Borders."
              as="h2"
              className="font-display text-[clamp(2rem,4.5vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white"
            />
            <SectionFade delay={0.12}>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#ADAAA6]">
                Accurate geographic routes linking our Kathmandu headquarters to trusted destination
                markets across the Gulf Cooperation Council and Malaysia. Select a country to explore.
              </p>
            </SectionFade>
          </div>
        )}

        {/* Country Selector Pill Strip — Horizontal swipe on narrow phones, wrapped pills on sm+ */}
        <div className="relative mb-6 sm:mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex sm:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            {DESTINATIONS.map((dest) => {
              const isActive = dest.id === selected.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => setSelectedId(dest.id)}
                  className={`shrink-0 min-h-[38px] rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#E31E24] text-white shadow-[0_8px_24px_-6px_rgba(227,30,36,0.7)]'
                      : 'border border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {dest.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive World Map + Destination Spotlight */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Accurate Vector Map Container */}
          <div className="lg:col-span-8 relative overflow-hidden rounded-2xl border border-white/10 bg-[#141313] p-2 sm:p-4 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 pt-2 pb-1 text-[11px] uppercase tracking-[0.16em] text-white/55">
              <span className="flex flex-wrap items-center gap-x-1.5">
                <span>Origin · Kathmandu, Nepal</span>
                <span className="whitespace-nowrap">(27.7° N, 85.3° E)</span>
              </span>
              <span className="hidden sm:inline text-[#D4D2CF] whitespace-nowrap">7 Destination Nations</span>
            </div>

            <div className="relative w-full aspect-[860/480]">
              <svg
                viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                className="h-full w-full"
                role="img"
                aria-label="Interactive world map showing recruitment connections from Nepal to Saudi Arabia, UAE, Oman, Bahrain, Malaysia, Kuwait, and Qatar"
              >
                <defs>
                  <linearGradient id="arcGradActive" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#E31E24" />
                  </linearGradient>
                  <filter id="glowCrimson" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle graticule lines */}
                {[120, 240, 360].map((y) => (
                  <line
                    key={`h-${y}`}
                    x1={0}
                    y1={y}
                    x2={MAP_WIDTH}
                    y2={y}
                    stroke="rgba(255,255,255,0.035)"
                  />
                ))}

                {/* Accurate Country Polygons from world-atlas */}
                <g>
                  {countries.map((country, idx) => {
                    const idStr = String(country.id ?? idx).padStart(3, '0');
                    const d = pathGenerator(country);
                    if (!d) return null;

                    const isNepal = idStr === nepalIso;
                    const isDestination = destIsoSet.has(idStr);
                    const isSelectedCountry = idStr === selected.isoNumeric;

                    const matchedDest = DESTINATIONS.find((dest) => dest.isoNumeric === idStr);

                    let fill = '#1E1D1C';
                    let stroke = 'rgba(212, 210, 207, 0.16)';
                    if (isNepal) {
                      fill = '#FFFFFF';
                      stroke = '#E31E24';
                    } else if (isSelectedCountry) {
                      fill = '#E31E24';
                      stroke = '#FF8A8E';
                    } else if (isDestination) {
                      fill = '#3B1F21';
                      stroke = 'rgba(240, 90, 95, 0.55)';
                    }

                    return (
                      <path
                        key={`c-${idStr}-${idx}`}
                        d={d}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isSelectedCountry || isNepal ? 1.2 : 0.6}
                        className={`transition-colors duration-300 ${
                          matchedDest ? 'cursor-pointer hover:fill-[#9B1B20]' : ''
                        }`}
                        onClick={() => matchedDest && setSelectedId(matchedDest.id)}
                      />
                    );
                  })}
                </g>

                {/* Animated Geodesic Connection Arcs from Kathmandu */}
                <g fill="none">
                  {destPoints.map(({ dest, arcPath }) => {
                    const isActive = dest.id === selected.id;
                    return (
                      <g key={`arc-${dest.id}`}>
                        <motion.path
                          d={arcPath}
                          stroke={isActive ? 'url(#arcGradActive)' : 'rgba(240, 90, 95, 0.34)'}
                          strokeWidth={isActive ? 2.4 : 0.9}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.9, ease: APPLE_EASE }}
                          filter={isActive ? 'url(#glowCrimson)' : undefined}
                        />
                      </g>
                    );
                  })}
                </g>

                {/* Destination Location Beacons with Expanded Mobile Touch Targets */}
                {destPoints.map(({ dest, x, y }) => {
                  const isActive = dest.id === selected.id;
                  return (
                    <g
                      key={`pt-${dest.id}`}
                      className="cursor-pointer"
                      onClick={() => setSelectedId(dest.id)}
                    >
                      {/* Invisible touch hit-area so small Gulf beacons are effortless to tap on phones */}
                      <circle cx={x} cy={y} r={18} fill="transparent" />
                      {isActive && (
                        <circle
                          cx={x}
                          cy={y}
                          r={10}
                          fill="#E31E24"
                          opacity={0.45}
                          className="beacon-ring"
                        />
                      )}
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 6.5 : 4.2}
                        fill={isActive ? '#FFFFFF' : '#F05A5F'}
                        stroke="#0D0C0C"
                        strokeWidth={1.6}
                      />
                      {isActive && (
                        <g transform={`translate(${x}, ${y - 15})`}>
                          <rect
                            x={-56}
                            y={-21}
                            width={112}
                            height={23}
                            rx={11.5}
                            fill="#0D0C0C"
                            fillOpacity={0.92}
                            stroke="#E31E24"
                            strokeWidth={1.2}
                          />
                          <text
                            textAnchor="middle"
                            y={-5.5}
                            fill="#FFFFFF"
                            fontSize={11.5}
                            fontWeight={600}
                            fontFamily="var(--font-sans)"
                          >
                            {dest.shortName}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Kathmandu Origin Beacon */}
                <g>
                  <circle
                    cx={nepalPoint.x}
                    cy={nepalPoint.y}
                    r={9}
                    fill="#D4D2CF"
                    opacity={0.4}
                    className="beacon-ring"
                  />
                  <circle
                    cx={nepalPoint.x}
                    cy={nepalPoint.y}
                    r={5.5}
                    fill="#D4D2CF"
                    stroke="#0D0C0C"
                    strokeWidth={1.6}
                  />
                  <text
                    x={nepalPoint.x + 10}
                    y={nepalPoint.y - 6}
                    fill="#F3F2F0"
                    fontSize={10.5}
                    fontWeight={700}
                    fontFamily="var(--font-sans)"
                  >
                    NEPAL (HQ)
                  </text>
                </g>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-3 pb-1 text-[11px] text-white/55">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rounded-full bg-white ring-1 ring-[#E31E24] shrink-0" />
                  Origin (Nepal)
                </span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E31E24] shrink-0" />
                  Selected Destination
                </span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#3B1F21] ring-1 ring-[#F05A5F]/60 shrink-0" />
                  Active Corridor
                </span>
              </div>
              <span className="whitespace-nowrap">Natural Earth projection</span>
            </div>
          </div>

          {/* Selected Destination 3D Tilt Spotlight Card */}
          <div className="lg:col-span-4 flex flex-col">
            <AnimatePresence mode="wait">
              <Tilt3DCard key={selected.id} maxTilt={6} className="h-full">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.42, ease: APPLE_EASE }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#181717]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={selected.image}
                      alt={`${selected.name} skyline and career opportunities`}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181717] via-[#181717]/20 to-transparent" />
                    <div
                      style={{ transform: 'translateZ(22px)' }}
                      className="absolute bottom-3 left-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D2CF]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#E31E24]" />
                      {selected.capital}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F05A5F]">
                        {selected.regionLabel}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-white mt-1.5">
                        {selected.name}
                      </h3>
                      <p className="mt-4 text-[15px] leading-[1.7] text-[#CCC9C5]">
                        {selected.description}
                      </p>

                      <div className="mt-6">
                        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/50 mb-3">
                          Key Focus Sectors
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {selected.keySectors.map((sector) => (
                            <span
                              key={sector}
                              className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-[11.5px] font-medium text-[#EFEFED]"
                            >
                              {sector}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(`/destinations/${selected.id}`)}
                      className="mt-7 group inline-flex items-center justify-center rounded-full bg-[#E31E24] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2181E] cursor-pointer"
                    >
                      <span>Explore {selected.shortName}</span>
                    </button>
                  </div>
                </motion.div>
              </Tilt3DCard>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
