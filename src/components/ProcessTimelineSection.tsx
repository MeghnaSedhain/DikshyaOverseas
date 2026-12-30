import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { RECRUITMENT_PROCESS } from '../data/siteData';
import { WordReveal, SectionFade } from './MotionPrimitives';
import OrbitalBrand3D from './OrbitalBrand3D';
import { scrollToSection } from './SmoothScroll';

export default function ProcessTimelineSection({ showHeader = true }: { showHeader?: boolean }) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 65%', 'end 55%'],
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const cards = RECRUITMENT_PROCESS.map((stage) =>
      document.getElementById(`process-step-${stage.step}`)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          const idx = RECRUITMENT_PROCESS.findIndex((s) => `process-step-${s.step}` === id);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: 0,
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const handleJump = (step: string, index: number) => {
    setActiveIndex(index);
    scrollToSection(`#process-step-${step}`, -120);
  };

  return (
    <section
      id="process"
      data-nav-theme="dark"
      className={`relative overflow-x-clip bg-[#0D0C0C] text-white ${
        showHeader ? 'py-16 sm:py-28 lg:py-32' : 'py-14 sm:py-24'
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {showHeader ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
              <div className="lg:col-span-7 max-w-2xl">
                <SectionFade>
                  <div className="mb-5">
                    <span className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F]">
                      Our Process
                    </span>
                  </div>
                </SectionFade>
                <WordReveal
                  text="From Opportunity to Achievement."
                  as="h2"
                  className="font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white"
                />
                <SectionFade delay={0.12}>
                  <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#ADAAA6]">
                    A structured, transparent six stage journey from initial client consultation
                    through post deployment support.
                  </p>
                </SectionFade>
              </div>
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <OrbitalBrand3D />
              </div>
            </div>

            {/* Six-step process timeline (Homepage only) */}
            <ol className="grid grid-cols-1 gap-y-7 lg:grid-cols-6 lg:gap-x-0">
              {RECRUITMENT_PROCESS.map((stage, index) => (
                <li key={stage.step} className="relative">
                  {index < RECRUITMENT_PROCESS.length - 1 && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute left-5 top-5 bottom-[-3rem] w-px bg-white/15 lg:hidden"
                      >
                        <motion.span
                          className="absolute left-0 top-0 w-full rounded-full bg-[#E31E24] shadow-[0_0_8px_rgba(227,30,36,0.5)]"
                          initial={{ height: '0%', opacity: 0.85 }}
                          whileInView={{ height: '100%' }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{
                            duration: 0.9,
                            delay: index * 0.9,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute left-5 right-[-1.25rem] top-5 hidden h-px bg-white/15 lg:block"
                      >
                        <motion.span
                          className="absolute left-0 top-0 h-full rounded-full bg-[#E31E24] shadow-[0_0_8px_rgba(227,30,36,0.5)]"
                          initial={{ width: '0%', opacity: 0.85 }}
                          whileInView={{ width: '100%' }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{
                            duration: 0.9,
                            delay: index * 0.9,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </span>
                    </>
                  )}
                  <Link
                    to={`/process#process-step-${stage.step}`}
                    className="group relative flex items-start gap-4 sm:min-h-[110px] lg:min-h-0 lg:flex-col lg:gap-5 lg:pr-5"
                  >
                    <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#0D0C0C] font-mono text-xs font-medium tabular-nums text-[#F05A5F] transition-colors duration-300 group-hover:border-[#E31E24] group-hover:bg-[#E31E24] group-hover:text-white">
                      {stage.step}
                    </span>
                    <span className="block pt-0.5 lg:pt-0">
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E9A96] transition-colors group-hover:text-[#F05A5F]">
                        {stage.subtitle}
                      </span>
                      <span className="mt-2 block max-w-[18rem] font-display text-base font-semibold leading-snug tracking-[-0.02em] text-white transition-colors group-hover:text-[#F05A5F] lg:text-[15px]">
                        {stage.title}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex justify-center lg:justify-start">
              <Link
                to="/process"
                className="group inline-flex items-center gap-2 border-b border-[#E31E24]/60 pb-1.5 text-sm font-semibold text-white transition-colors hover:border-[#F05A5F] hover:text-[#F05A5F]"
              >
                Explore Full Process
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Mobile / Tablet Compact Step Strip with scroll fade hint */}
            <div className="relative lg:hidden mb-8">
              <div className="overflow-x-auto no-scrollbar pb-1 pr-8">
                <div className="flex items-center gap-2 min-w-max">
                  {RECRUITMENT_PROCESS.map((stage, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={stage.step}
                        type="button"
                        onClick={() => handleJump(stage.step, idx)}
                        className={`rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#E31E24] text-white'
                            : 'border border-white/15 bg-white/[0.04] text-[#BDBAB6] hover:text-white'
                        }`}
                      >
                        {stage.step} · {stage.subtitle}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0D0C0C] to-transparent"
              />
            </div>

            {/* Reference Layout: Sticky Left Sidebar + Glowing Vertical Timeline + Stacked Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Sticky "On this page" Navigation */}
              <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28">
                <p className="mb-4 text-xs font-semibold tracking-[0.06em] text-[#F05A5F]">
                  On this page
                </p>
                <nav
                  aria-label="Process steps"
                  className="relative border-l border-white/12 space-y-1"
                >
                  {RECRUITMENT_PROCESS.map((stage, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={stage.step}
                        type="button"
                        onClick={() => handleJump(stage.step, idx)}
                        className={`relative block w-full py-2.5 pl-4 text-left text-[13.5px] leading-snug transition-colors cursor-pointer ${
                          isActive
                            ? 'font-semibold text-white'
                            : 'font-normal text-[#9B9793] hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="process-sidebar-indicator"
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute -left-[1px] top-1.5 bottom-1.5 w-[2px] rounded-full bg-[#E31E24] shadow-[0_0_12px_rgba(227,30,36,0.75)]"
                          />
                        )}
                        {stage.title}
                      </button>
                    );
                  })}
                </nav>
              </aside>

              {/* Right: Continuous Vertical Timeline Rail + Stacked Stage Cards */}
              <div ref={timelineRef} className="lg:col-span-9 relative pl-9 sm:pl-14">
                {/* Background Vertical Track */}
                <div
                  aria-hidden="true"
                  className="absolute left-[11px] sm:left-[15px] top-7 bottom-7 w-[2px] bg-white/12 rounded-full"
                >
                  {/* Scroll-Linked Glowing Crimson Fill */}
                  <motion.div
                    className="w-full h-full origin-top rounded-full bg-gradient-to-b from-[#FFFFFF] via-[#E31E24] to-[#F05A5F] shadow-[0_0_12px_rgba(227,30,36,0.65)]"
                    style={{ scaleY: progressScale }}
                  />
                </div>

                <div className="space-y-6 sm:space-y-7">
                  {RECRUITMENT_PROCESS.map((stage, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <article
                        key={stage.step}
                        id={`process-step-${stage.step}`}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className="relative scroll-mt-28 group"
                      >
                        {/* Node Dot on Vertical Rail */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[32px] sm:-left-[48px] top-8 flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 ${
                            isActive
                              ? 'border-[#F05A5F] bg-[#FFFFFF] shadow-[0_0_18px_4px_rgba(227,30,36,0.85)] scale-110'
                              : 'border-white/35 bg-[#0D0C0C] group-hover:border-[#E31E24]'
                          }`}
                        >
                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-[#E31E24]" />
                          )}
                        </span>

                        {/* Thin Horizontal Connector from Node to Card */}
                        <span
                          aria-hidden="true"
                          className={`hidden sm:block absolute -left-[32px] top-[40px] h-[1px] w-[32px] transition-colors duration-300 ${
                            isActive
                              ? 'bg-[#E31E24]/70'
                              : 'bg-white/15 group-hover:bg-[#E31E24]/45'
                          }`}
                        />

                        {/* Elevated Rounded Card */}
                        <div
                          className={`rounded-2xl border p-6 sm:p-9 transition-all duration-300 ${
                            isActive
                              ? 'border-[#E31E24]/45 bg-gradient-to-br from-[#1B1717] via-[#141212] to-[#111010] shadow-[0_20px_50px_-24px_rgba(227,30,36,0.35)]'
                              : 'border-white/10 bg-[#141313]/85 hover:border-white/25 hover:bg-[#171616]'
                          }`}
                        >
                          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.2em]">
                            <span className="text-[#F05A5F] tabular-nums">{stage.step}</span>
                            <span className="text-[#9E9A96]">{stage.subtitle}</span>
                          </div>

                          <h3 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.02em] text-white leading-snug">
                            {stage.title}
                          </h3>

                          <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.75] text-[#C8C4C0]">
                            {stage.description}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
