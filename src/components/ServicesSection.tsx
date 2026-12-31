import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { WordReveal } from './MotionPrimitives';
import Scroll3DStage from './Scroll3DStage';

gsap.registerPlugin(ScrollTrigger);

/**
 * Clean White Chapter (#FFFFFF) featuring Signature Animation #4:
 * Whisper-smooth GSAP ScrollTrigger parallax framing across all 3 core services.
 */
export default function ServicesSection({ showHeader = true }: { showHeader?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const parallaxImgs = sectionRef.current?.querySelectorAll<HTMLElement>('.service-parallax-img');
      parallaxImgs?.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.11, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      data-nav-theme="light"
      className={`relative bg-white text-[#0D0C0C] ${
        showHeader ? 'py-24 sm:py-32 lg:py-36' : 'py-12 sm:py-16'
      } overflow-hidden`}
    >
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {showHeader && (
          <div className="max-w-3xl pb-16 sm:pb-24 border-b border-[#E5E5E3]">
            <div className="mb-5">
              <span className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Our Services
              </span>
            </div>
            <WordReveal
              text="Precision Workforce Solutions, Built for Scale."
              as="h2"
              className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0D0C0C]"
            />
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#54514F]">
              Three integrated disciplines working together to source, prepare, and connect
              exceptional professionals with international organizations.
            </p>
          </div>
        )}

        {/* Three Distinct White Editorial Service Bands */}
        <div className="divide-y divide-[#E7E7E5]">
          {SERVICES.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-center py-16 sm:py-24"
              >
                {/* Media Column (Apple 3D Rotating Perspective Stage + Parallax) */}
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                  <Scroll3DStage direction={reversed ? 'right' : 'left'} intensity={0.85}>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#ECECEB] shadow-[0_36px_80px_-30px_rgba(13,12,12,0.26)]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="service-parallax-img h-full w-full object-cover will-change-transform"
                      />
                      <div className="absolute bottom-5 left-5">
                        <span className="rounded-full bg-[#0D0C0C]/82 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-white backdrop-blur-md">
                          {service.eyebrow}
                        </span>
                      </div>
                    </div>
                  </Scroll3DStage>
                </div>

                {/* Editorial Content Column */}
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="font-display text-[3.5rem] sm:text-[4.5rem] font-bold leading-none tracking-[-0.04em] text-[#E8E8E6] select-none mb-2">
                    {service.number}
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4D2CF] mb-3">
                    {service.title}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-medium leading-[1.15] tracking-[-0.025em] text-[#0D0C0C]">
                    {service.headline}
                  </h3>
                  <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.72] text-[#54514F]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#2B2A29]">
                        <Check className="h-4 w-4 text-[#E31E24] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Link
                      to={`/services/${service.id}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#0D0C0C] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#E31E24]"
                    >
                      Explore Service
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
