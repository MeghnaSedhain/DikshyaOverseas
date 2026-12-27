import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WordReveal, SectionFade } from './MotionPrimitives';

export default function FinalCtaSection() {
  const navigate = useNavigate();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <section
      ref={ref}
      data-nav-theme="dark"
      className="relative min-h-[78vh] flex items-center justify-center overflow-hidden bg-[#0D0C0C] text-white"
    >
      {/* Cinematic Background */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src="/images/cta-skyline.jpg"
          alt="International professionals looking out over a modern city skyline at dusk"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Graded overlays for dramatic legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D0C0C]/82 via-[#0D0C0C]/58 to-[#0D0C0C]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(227,30,36,0.14),transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8 py-28 text-center">
        <SectionFade>
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D4D2CF]">
            Your Future. Our Global Connection.
          </p>
        </SectionFade>

        <WordReveal
          text="THE NEXT OPPORTUNITY STARTS WITH A CONNECTION."
          as="h2"
          className="font-display text-[clamp(2.2rem,5.2vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.035em] text-hero-silver"
        />

        <SectionFade delay={0.18}>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#E2E0DD]">
            Let&apos;s create meaningful opportunities and build a stronger global workforce together.
          </p>
        </SectionFade>

        <SectionFade delay={0.28}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#E31E24] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#C2181E] hover:shadow-[0_14px_36px_-8px_rgba(227,30,36,0.7)] cursor-pointer"
            >
              Contact Our Team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/[0.06] px-8 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-[#0D0C0C] cursor-pointer"
            >
              Explore Our Services
            </button>
          </div>
        </SectionFade>
      </div>
    </section>
  );
}
