import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { geoOrthographic, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, Geometry } from 'geojson';
import worldAtlas from 'world-atlas/countries-110m.json';
import { COMPANY_INFO, DESTINATIONS } from '../data/siteData';
import { APPLE_EASE } from './MotionPrimitives';

const GLOBE_SIZE = 560;

interface GlobeStop {
  id: string;
  step: string;
  label: string;
  title: string;
  description: string;
  rotation: [number, number, number]; // [lon, lat, roll] for d3 geoOrthographic
  activeIsos: string[];
  coords: [number, number];
}

const GLOBE_STOPS: GlobeStop[] = [
  {
    id: 'nepal',
    step: '01',
    label: 'Origin · Kathmandu HQ',
    title: 'Precision Talent Begins in Nepal.',
    description:
      'Licensed under Foreign Employment Licence No. 1691/080/081, our Tilganga Marg headquarters recruits nationwide, conducts practical trade tests, and completes medical, visa, labour approval, and pre departure orientation before every deployment.',
    rotation: [-85.3, -24, 0],
    activeIsos: ['524'],
    coords: COMPANY_INFO.headquartersCoords,
  },
  {
    id: 'gcc-east',
    step: '02',
    label: 'Gulf Corridor · East',
    title: 'UAE, Oman & Qatar.',
    description:
      'Deploying vetted Nepalese professionals across UAE hospitality, food production, and facilities; Oman energy, shipping, and hotel groups; and Qatar civil contracting, oil & gas, and security operations.',
    rotation: [-55, -22, 0],
    activeIsos: ['784', '512', '634'],
    coords: [54.3773, 24.4539],
  },
  {
    id: 'gcc-west',
    step: '03',
    label: 'Gulf Corridor · West',
    title: 'Saudi Arabia, Bahrain & Kuwait.',
    description:
      'Our strongest GCC corridor, supplying Saudi Arabian hospitality, FMCG, retail, and contracting leaders; Bahraini engineering, manufacturing, and security firms; and Kuwaiti energy, healthcare, transport, and maintenance teams.',
    rotation: [-46.5, -24, 0],
    activeIsos: ['682', '048', '414'],
    coords: [46.6753, 24.7136],
  },
  {
    id: 'malaysia',
    step: '04',
    label: 'Southeast Asia',
    title: 'Malaysia Industrial Hubs.',
    description:
      'Connecting dependable, pre screened workers from Nepal with Malaysian employers across modern manufacturing plants, FMCG packaging and warehousing, commercial agriculture, and commercial security services.',
    rotation: [-101.7, -8, 0],
    activeIsos: ['458'],
    coords: [101.6869, 3.139],
  },
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

/**
 * Apple AirPods-style pinned 3D scroll-rotating Orthographic Globe.
 * Scrolling smoothly rotates the real Earth across Nepal, GCC, and Malaysia,
 * revealing every destination angle and callout. Supports drag-to-spin without
 * trapping vertical touch scrolling on mobile screens.
 */
export default function AppleGlobeShowcase() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProg, setScrollProg] = useState(0);
  const [dragOffset, setDragOffset] = useState<[number, number]>([0, 0]);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{
    x: number;
    y: number;
    base: [number, number];
    lockedAxis: 'x' | 'y' | null;
    pointerType: string;
  } | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProg(latest);
  });

  // Reset subtle drag offset when user finishes interacting
  useEffect(() => {
    if (!isDragging && (dragOffset[0] !== 0 || dragOffset[1] !== 0)) {
      const timer = window.setTimeout(() => {
        setDragOffset([0, 0]);
      }, 2800);
      return () => window.clearTimeout(timer);
    }
  }, [isDragging, dragOffset]);

  // Compute interpolated globe rotation from scroll progress
  const maxIdx = GLOBE_STOPS.length - 1;
  const scaled = Math.max(0, Math.min(maxIdx, scrollProg * maxIdx));
  const segIdx = Math.min(Math.floor(scaled), maxIdx - 1);
  const segT = scaled - segIdx;
  const easedT = segT * segT * (3 - 2 * segT);

  const baseLon = lerp(GLOBE_STOPS[segIdx].rotation[0], GLOBE_STOPS[segIdx + 1].rotation[0], easedT);
  const baseLat = lerp(GLOBE_STOPS[segIdx].rotation[1], GLOBE_STOPS[segIdx + 1].rotation[1], easedT);
  const rotation: [number, number, number] = [baseLon + dragOffset[0], baseLat + dragOffset[1], 0];

  const activeStopIndex = Math.round(scaled);
  const activeStop = GLOBE_STOPS[activeStopIndex];

  const jumpToStop = (index: number) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(0, sectionRef.current.offsetHeight - window.innerHeight);
    const targetY = sectionTop + (index / maxIdx) * scrollableDistance;
    const lenis = (window as unknown as { __lenis?: { scrollTo?: (y: number) => void } }).__lenis;
    if (lenis?.scrollTo) {
      lenis.scrollTo(targetY);
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const countries = useMemo(() => {
    const topo = worldAtlas as unknown as Topology<{ countries: GeometryCollection }>;
    return feature(topo, topo.objects.countries).features as Feature<Geometry>[];
  }, []);

  const graticule = useMemo(() => geoGraticule10(), []);
  const allDestIsos = useMemo(() => new Set(DESTINATIONS.map((d) => d.isoNumeric)), []);

  const projection = useMemo(
    () =>
      geoOrthographic()
        .scale(GLOBE_SIZE * 0.46)
        .translate([GLOBE_SIZE / 2, GLOBE_SIZE / 2])
        .clipAngle(90)
        .rotate(rotation),
    [rotation[0], rotation[1]]
  );

  const pathGen = useMemo(() => geoPath().projection(projection), [projection]);
  const spherePath = pathGen({ type: 'Sphere' }) ?? '';
  const graticulePath = pathGen(graticule) ?? '';

  const arcs = useMemo(() => {
    return DESTINATIONS.map((dest) => {
      const line: Geometry = {
        type: 'LineString',
        coordinates: [COMPANY_INFO.headquartersCoords, dest.coordinates],
      };
      const isHighlighted = activeStop.activeIsos.includes(dest.isoNumeric);
      return { id: dest.id, d: pathGen(line) ?? '', isHighlighted };
    });
  }, [pathGen, activeStop.activeIsos]);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === 'mouse') {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
    }
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      base: dragOffset,
      lockedAxis: e.pointerType === 'mouse' ? 'x' : null,
      pointerType: e.pointerType,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const start = dragStartRef.current;
    if (!start) return;

    const rawDx = e.clientX - start.x;
    const rawDy = e.clientY - start.y;

    // On touch pointers, allow vertical page scrolling unless the gesture is clearly horizontal
    if (start.pointerType !== 'mouse' && start.lockedAxis === null) {
      if (Math.abs(rawDx) < 8 && Math.abs(rawDy) < 8) return;
      if (Math.abs(rawDy) > Math.abs(rawDx)) {
        start.lockedAxis = 'y';
        dragStartRef.current = null;
        setIsDragging(false);
        return;
      }
      start.lockedAxis = 'x';
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore if pointer already released
      }
      setIsDragging(true);
    }

    if (start.lockedAxis !== 'x') return;

    const dx = rawDx * 0.35;
    const dy = -rawDy * 0.35;
    setDragOffset([
      Math.max(-180, Math.min(180, start.base[0] + dx)),
      Math.max(-45, Math.min(45, start.base[1] + dy)),
    ]);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  return (
    <section
      id="destinations"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative bg-[#0D0C0C] text-white h-[230vh] sm:h-[260vh] lg:h-[270vh]"
    >
      {/* Pinned Sticky Apple-Style 3D Stage */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center overflow-hidden">
        {/* Subtle crimson atmosphere */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_50%,rgba(227,30,36,0.13),transparent_55%)]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-4 sm:gap-7 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10 pt-16 pb-3 sm:pt-20">
          {/* Left / Bottom on very compact screens: Dynamic Callout Story synced to Globe Rotation */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="mb-2 sm:mb-4">
              <span className="text-[12.5px] sm:text-[14px] font-bold uppercase tracking-[0.24em] text-[#F05A5F]">
                Global Reach
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStop.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.34, ease: APPLE_EASE }}
                className="min-h-[168px] sm:min-h-[215px] lg:min-h-[245px]"
              >
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#D4D2CF] mb-1.5 sm:mb-2">
                  {activeStop.step} / 0{GLOBE_STOPS.length} · {activeStop.label}
                </p>
                <h2 className="font-display text-[clamp(1.5rem,4.2vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
                  {activeStop.title}
                </h2>
                <p className="mt-2.5 sm:mt-4 text-[14.5px] sm:text-[16px] leading-[1.66] sm:leading-[1.7] text-[#ADAAA6] text-justify [text-align-last:left] [text-justify:inter-word] max-w-full lg:max-w-[540px]">
                  {activeStop.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Interactive Step Selector Dots / Buttons */}
            <div className="mt-3 sm:mt-6 flex items-center gap-2" role="tablist" aria-label="Globe corridors">
              {GLOBE_STOPS.map((stop, idx) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => jumpToStop(idx)}
                  aria-label={`View corridor ${stop.step}: ${stop.title}`}
                  aria-selected={idx === activeStopIndex}
                  role="tab"
                  className="group py-2 cursor-pointer"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeStopIndex
                        ? 'w-9 sm:w-10 bg-[#E31E24]'
                        : 'w-4 sm:w-5 bg-white/25 group-hover:bg-white/45'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="mt-3.5 sm:mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => navigate('/destinations')}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-[#0D0C0C] transition-all hover:bg-[#E31E24] hover:text-white cursor-pointer"
              >
                Explore All 7 Countries
              </button>
            </div>
          </div>

          {/* Right / Top on mobile: Interactive 3D Rotating Orthographic Globe */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex items-center justify-center">
            <div className="relative w-full max-w-[215px] min-[380px]:max-w-[245px] min-[430px]:max-w-[275px] sm:max-w-[360px] lg:max-w-[540px] xl:max-w-[560px] aspect-square">
              <svg
                viewBox={`0 0 ${GLOBE_SIZE} ${GLOBE_SIZE}`}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`h-full w-full select-none touch-pan-y ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
                role="img"
                aria-label="Interactive 3D rotating globe showing Dikshya Overseas routes from Nepal to Saudi Arabia, UAE, Oman, Bahrain, Malaysia, Kuwait, and Qatar"
              >
                <defs>
                  <radialGradient id="globeSphereShade" cx="38%" cy="32%" r="68%">
                    <stop offset="0%" stopColor="#2B2928" />
                    <stop offset="58%" stopColor="#141313" />
                    <stop offset="100%" stopColor="#070707" />
                  </radialGradient>
                  <filter id="globeGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Subtle outer atmospheric halo */}
                <circle
                  cx={GLOBE_SIZE / 2}
                  cy={GLOBE_SIZE / 2}
                  r={GLOBE_SIZE * 0.468}
                  fill="none"
                  stroke="rgba(227, 30, 36, 0.22)"
                  strokeWidth={2}
                />

                {/* Ocean Sphere */}
                <path
                  d={spherePath}
                  fill="url(#globeSphereShade)"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth={1}
                />

                {/* Delicate Graticule Grid */}
                <path
                  d={graticulePath}
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth={0.7}
                />

                {/* Accurate World Countries */}
                <g>
                  {countries.map((country, idx) => {
                    const idStr = String(country.id ?? idx).padStart(3, '0');
                    const d = pathGen(country);
                    if (!d) return null;

                    const isNepal = idStr === '524';
                    const isFocused = activeStop.activeIsos.includes(idStr);
                    const isCorridor = allDestIsos.has(idStr);

                    let fill = '#22201F';
                    let stroke = 'rgba(255,255,255,0.08)';
                    if (isNepal) {
                      fill = '#FFFFFF';
                      stroke = '#E31E24';
                    } else if (isFocused) {
                      fill = '#E31E24';
                      stroke = '#FF9C9F';
                    } else if (isCorridor) {
                      fill = '#4A2022';
                      stroke = 'rgba(240,90,95,0.45)';
                    }

                    return (
                      <path
                        key={`g-${idStr}-${idx}`}
                        d={d}
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isNepal || isFocused ? 1.1 : 0.45}
                        className="transition-colors duration-300"
                      />
                    );
                  })}
                </g>

                {/* Great-Circle Corridor Arcs */}
                <g fill="none">
                  {arcs.map((arc) =>
                    arc.d ? (
                      <path
                        key={`garc-${arc.id}`}
                        d={arc.d}
                        stroke={arc.isHighlighted ? '#E31E24' : 'rgba(255,255,255,0.22)'}
                        strokeWidth={arc.isHighlighted ? 2.4 : 0.9}
                        filter={arc.isHighlighted ? 'url(#globeGlow)' : undefined}
                      />
                    ) : null
                  )}
                </g>

                {/* Subtle Specular Lighting Rim */}
                <path
                  d={spherePath}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth={1.2}
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
