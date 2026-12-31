import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import { APPLE_EASE } from '../components/MotionPrimitives';
import { SERVICES } from '../data/siteData';
import type { ServiceItem } from '../data/siteData';

function ServiceContent({ service }: { service: ServiceItem }) {
  const count = service.subItems.length;
  const remainder = count % 3;

  const getCardSpan = (idx: number) => {
    const tabletSpan = count % 2 === 1 && idx === count - 1 ? 'sm:col-span-2' : 'sm:col-span-1';
    if (remainder === 2 && idx >= count - 2) {
      return `${tabletSpan} lg:col-span-3`;
    }
    if (remainder === 1 && idx === count - 1) {
      return `${tabletSpan} lg:col-span-6`;
    }
    return `${tabletSpan} lg:col-span-2`;
  };

  return (
    <>
      <section data-nav-theme="light" className="bg-white py-16 text-[#0D0C0C] sm:py-24">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <img
            src={service.image}
            alt={service.imageAlt}
            className="aspect-[16/10] w-full rounded-2xl object-cover"
          />
          <div>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.03em] sm:text-4xl">
              {service.headline}
            </h2>
            <ul className="mt-7 space-y-3">
              {service.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3 text-sm text-[#2B2A29]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E31E24]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        data-nav-theme="light"
        className="relative border-t border-[#E6E5E2] bg-[#F4F3F1] py-20 text-[#0D0C0C] sm:py-28"
      >
        {/* Subtle ambient corner wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.85),transparent_55%)]"
        />

        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          {/* Editorial section header */}
          <div className="max-w-2xl">
            <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0D0C0C]">
              What&apos;s Included
            </h2>
            <p className="mt-3 text-[15.5px] sm:text-[16px] leading-[1.68] text-[#5C5957]">
              Structured end to end capabilities built to match your roles, compliance needs, and
              deployment timeline.
            </p>
          </div>

          {/* Monolithic architectural hairline bento frame */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.7, ease: APPLE_EASE }}
            className="mt-10 overflow-hidden rounded-[26px] border border-[#262423] bg-[#2A2826] shadow-[0_32px_80px_-34px_rgba(13,12,12,0.5)]"
          >
            <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-6">
              {service.subItems.map((item, idx) => (
                <article
                  key={item.title}
                  className={`group relative flex h-full flex-col overflow-hidden bg-[#141313] p-8 transition-colors duration-300 hover:bg-[#1B1919] sm:p-9 lg:p-10 ${getCardSpan(idx)}`}
                >
                  {/* Subtle hover radial crimson bloom from top-left */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(280px_circle_at_0%_0%,rgba(227,30,36,0.12),transparent_68%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Precision left crimson accent bar on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-[#E31E24] transition-transform duration-500 ease-out group-hover:scale-y-100"
                  />

                  {/* Oversized editorial numeral */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      aria-hidden="true"
                      className="select-none font-display text-[2.6rem] font-medium leading-[0.9] tracking-[-0.045em] text-white/15 tabular-nums transition-colors duration-300 group-hover:text-[#E31E24]/70"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Expanding crimson divider rule */}
                  <div className="relative z-10 mt-6 flex items-center">
                    <span className="h-[2px] w-7 bg-[#E31E24] transition-all duration-500 ease-out group-hover:w-14" />
                    <span className="h-px flex-1 bg-white/10 transition-colors duration-300 group-hover:bg-white/20" />
                  </div>

                  {/* Title & crisp description */}
                  <div className="relative z-10 mt-5 flex flex-1 flex-col">
                    <h3 className="font-display text-[1.16rem] font-medium leading-snug tracking-[-0.025em] text-white sm:text-[1.24rem]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.72] text-[#B8B4B0] text-justify [text-align-last:left] [text-justify:inter-word]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>

          {/* Standalone Tailored Engagement Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: APPLE_EASE }}
            className="group/cta relative mt-8 flex flex-col gap-6 overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-br from-[#2B1113] via-[#180C0D] to-[#0D0C0C] px-8 py-8 text-white shadow-[0_26px_64px_-32px_rgba(13,12,12,0.5)] sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-9"
          >
            {/* Subtle architectural dot matrix + crimson atmospheric glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.065)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_80%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(227,30,36,0.28),transparent_60%)] transition-opacity duration-500 group-hover/cta:opacity-100"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E31E24]/70 to-transparent"
            />

            <div className="relative z-10">
              <p className="text-[12.5px] sm:text-[13px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F]">
                Tailored Engagement
              </p>
              <h3 className="mt-3 font-display text-[1.28rem] font-medium leading-snug tracking-[-0.025em] text-white sm:text-[1.45rem]">
                Need a custom {service.title.toLowerCase()} plan?
              </h3>
              <p className="mt-2 max-w-xl text-[15px] leading-[1.68] text-[#B8B4B0]">
                Share your hiring timeline, target roles, and workforce requirements with our
                recruitment specialists.
              </p>
            </div>
            <div className="relative z-10 shrink-0">
              <Link
                to="/contact"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#E31E24] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#C2181E] hover:shadow-[0_16px_36px_-8px_rgba(227,30,36,0.72)] sm:w-auto"
              >
                <span>Discuss Your Requirements</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default function ServiceDetailPage({ serviceId }: { serviceId: string }) {
  const service = SERVICES.find((item) => item.id === serviceId);

  if (!service) return <Navigate to="/services" replace />;

  return (
    <PageTransition>
      <PageHero
        eyebrow={service.eyebrow}
        title={service.title}
        subtitle={service.description}
        breadcrumb={service.title}
        backgroundImage={service.image}
      />
      <ServiceContent service={service} />
    </PageTransition>
  );
}
