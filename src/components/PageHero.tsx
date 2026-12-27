import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { APPLE_EASE } from './MotionPrimitives';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
  backgroundImage?: string;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  backgroundImage,
}: PageHeroProps) {
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#0D0C0C] text-white pt-32 pb-20 sm:pt-40 sm:pb-24 border-b border-white/10"
    >
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-28 [filter:contrast(1.06)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#0D0C0C]/85 via-[#0D0C0C]/72 to-[#0D0C0C]"
          />
        </>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(227,30,36,0.12),transparent_55%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#999592]">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="text-[#E6E4E1]">{breadcrumb}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: APPLE_EASE }}
          className="max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#E31E24]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F]">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.35rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-[1.65] text-[#C4C1BD]">
            {subtitle}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
