import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, X } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';
import { WordReveal, APPLE_EASE } from './MotionPrimitives';
import Scroll3DStage from './Scroll3DStage';

gsap.registerPlugin(ScrollTrigger);

/**
 * Clean White Chapter (#FFFFFF) featuring Signature Animation #4:
 * Whisper-smooth GSAP ScrollTrigger parallax framing across all 3 core services.
 */
export default function ServicesSection({ showHeader = true }: { showHeader?: boolean }) {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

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
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#E31E24]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Our Services
              </span>
            </div>
            <WordReveal
              text="Precision Workforce Solutions, Built for Scale."
              as="h2"
              className="font-display text-[clamp(2.2rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#0D0C0C]"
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
                  <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-bold leading-[1.15] tracking-[-0.025em] text-[#0D0C0C]">
                    {service.headline}
                  </h3>
                  <p className="mt-5 text-[15.5px] leading-[1.7] text-[#54514F]">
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
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#0D0C0C] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#E31E24] cursor-pointer"
                    >
                      Explore Service
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.35, ease: APPLE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white text-[#0D0C0C] shadow-2xl"
            >
              <div className="relative h-52 sm:h-60 overflow-hidden">
                <img
                  src={selectedService.image}
                  alt={selectedService.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0C]/80 via-[#0D0C0C]/20 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute right-4 top-4 rounded-full bg-[#0D0C0C]/80 p-2 text-white transition-colors hover:bg-[#E31E24] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F3F2F0]">
                    {selectedService.eyebrow} · {selectedService.title}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <h4 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-[#0D0C0C]">
                  {selectedService.headline}
                </h4>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#54514F]">
                  {selectedService.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-h-60 overflow-y-auto pr-1">
                  {selectedService.subItems.map((sub) => (
                    <div
                      key={sub.title}
                      className="rounded-xl border border-[#E5E5E3] bg-[#F8F8F7] p-3.5"
                    >
                      <div className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-[#E31E24] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-[#0D0C0C]">
                            {sub.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#54514F]">
                            {sub.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedService(null);
                      navigate('/contact');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2181E] cursor-pointer"
                  >
                    Inquire About {selectedService.title}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
