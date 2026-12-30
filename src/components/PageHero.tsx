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
  aside?: React.ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  backgroundImage,
  aside,
}: PageHeroProps) {
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#0D0C0C] text-white pt-28 pb-14 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24 border-b border-white/10"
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

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 sm:mb-6 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-[#999592]">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
          <span className="text-[#E6E4E1] break-words">{breadcrumb}</span>
        </nav>

        <div
          className={
            aside
              ? 'flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between'
              : ''
          }
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: APPLE_EASE }}
            className="max-w-3xl"
          >
            <div className="mb-4">
              <span className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F]">
                {eyebrow}
              </span>
            </div>

            <h1 className="font-display text-[clamp(2rem,5.2vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.035em] text-white">
              {title}
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-[1.65] text-[#C4C1BD]">
              {subtitle}
            </p>
          </motion.div>

          {aside && (
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: APPLE_EASE }}
              className="shrink-0 flex justify-center lg:justify-end lg:pr-4 xl:pr-8"
            >
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
