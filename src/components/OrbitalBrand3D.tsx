import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

/**
 * Ownable Dikshya Overseas 3D brand emblem inspired by the official logo:
 * an obsidian-and-crimson meridian globe with a tilted orbital flight path
 * and ascending aircraft smoothly rotating in true 3D perspective.
 */
export default function OrbitalBrand3D({
  className = '',
  size = 'default',
}: {
  className?: string;
  size?: 'default' | 'lg';
}) {
  const isLarge = size === 'lg';
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const scrollTiltY = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 130, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 130, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width - 0.5) * 28);
    pointerY.set(-((e.clientY - rect.top) / rect.height - 0.5) * 22);
  };

  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 1000 }}
      className={`relative flex items-center justify-center select-none ${className}`}
      aria-label="Dikshya Overseas 3D orbital globe emblem"
    >
      {/* Subtle crimson back-halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute rounded-full bg-[radial-gradient(circle,rgba(227,30,36,0.24)_0%,transparent_68%)] blur-xl ${
          isLarge
            ? 'h-64 w-64 sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]'
            : 'h-52 w-52 sm:h-64 sm:w-64'
        }`}
      />

      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateY: smoothX,
                rotateX: smoothY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative flex items-center justify-center will-change-transform ${
          isLarge
            ? 'h-64 w-64 sm:h-[332px] sm:w-[332px] lg:h-[372px] lg:w-[372px]'
            : 'h-56 w-56 sm:h-68 sm:w-68'
        }`}
      >
        {/* Inner Shaded Obsidian-Charcoal Globe */}
        <motion.div
          style={prefersReduced ? undefined : { rotateZ: scrollTiltY }}
          className={`relative flex items-center justify-center rounded-full border border-white/15 bg-[radial-gradient(circle_at_32%_28%,#3A3836_0%,#181717_55%,#070707_100%)] shadow-[inset_-12px_-16px_28px_rgba(0,0,0,0.85),0_20px_50px_-10px_rgba(0,0,0,0.85)] ${
            isLarge
              ? 'h-40 w-40 sm:h-52 sm:w-52 lg:h-[232px] lg:w-[232px]'
              : 'h-36 w-36 sm:h-42 sm:w-42'
          }`}
        >
          {/* Logo-inspired Crimson Half-Globe Meridian Arc */}
          <svg
            viewBox="0 0 120 120"
            className="h-[88%] w-[88%]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 28 16 C 68 16, 98 36, 98 60 C 98 84, 68 104, 28 104"
              stroke="#E31E24"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 52 14 C 49 30, 62 39, 55 51 C 46 62, 30 60, 34 72 C 38 82, 56 80, 56 93 C 56 100, 48 103, 50 108"
              stroke="#E31E24"
              strokeOpacity="0.88"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse
              cx="60"
              cy="60"
              rx="48"
              ry="16"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
            <ellipse
              cx="60"
              cy="60"
              rx="22"
              ry="48"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
          </svg>
        </motion.div>

        {/* Secondary Subtle Tilted Orbital Ring */}
        <div
          aria-hidden="true"
          style={{
            transform: 'rotateX(68deg) rotateY(22deg)',
            transformStyle: 'preserve-3d',
          }}
          className={`pointer-events-none absolute rounded-full border border-white/28 ${
            isLarge
              ? 'h-56 w-56 sm:h-[288px] sm:w-[288px] lg:h-[322px] lg:w-[322px]'
              : 'h-48 w-48 sm:h-58 sm:w-58'
          }`}
        />

        {/* Primary Orbital Flight Path with Orbiting Crimson Jet */}
        <div
          style={{
            transform: 'rotateX(64deg) rotateY(-24deg)',
            transformStyle: 'preserve-3d',
          }}
          className={`pointer-events-none absolute ${
            isLarge
              ? 'h-60 w-60 sm:h-[314px] sm:w-[314px] lg:h-[354px] lg:w-[354px]'
              : 'h-52 w-52 sm:h-64 sm:w-64'
          }`}
        >
          <motion.div
            animate={prefersReduced ? undefined : { rotateZ: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative h-full w-full rounded-full border border-white/38"
          >
            {/* Ascending Crimson Aircraft Node riding the 3D orbit */}
            <div
              style={{
                transform: 'translate(-50%, -50%) rotateX(-64deg) rotateZ(22deg)',
              }}
              className={`absolute top-0 left-1/2 flex items-center justify-center rounded-full bg-[#0D0C0C] ring-1 ring-[#E31E24]/70 shadow-[0_0_24px_rgba(227,30,36,0.75)] ${
                isLarge ? 'h-10 w-10 lg:h-11 lg:w-11' : 'h-9 w-9'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className={isLarge ? 'h-5 w-5 lg:h-6 lg:w-6' : 'h-5 w-5'}
                fill="#E31E24"
                aria-hidden="true"
              >
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Crisp Orbital Metadata Tag */}
        <div
          style={{ transform: 'translateZ(30px)' }}
          className={`pointer-events-none absolute -bottom-1 right-2 rounded-full border border-white/15 bg-[#141313]/90 font-semibold uppercase tracking-[0.2em] text-[#D4D2CF] backdrop-blur-md ${
            isLarge ? 'px-3.5 py-1.5 text-[11px]' : 'px-3 py-1 text-[10px]'
          }`}
        >
          KTM · 7 Nations
        </div>
      </motion.div>
    </div>
  );
}
