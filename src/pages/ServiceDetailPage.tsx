import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Check,
  Clock,
  Compass,
  Database,
  Globe2,
  GraduationCap,
  Laptop,
  Layers,
  MapPin,
  Megaphone,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Target,
  UserPlus,
  Users,
  type LucideIcon,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import { APPLE_EASE } from '../components/MotionPrimitives';
import { SERVICES } from '../data/siteData';
import type { ServiceItem } from '../data/siteData';

const CAPABILITY_ICONS: Record<string, LucideIcon> = {
  // Recruitment Services
  'Executive Search': Award,
  'Contract Staffing': Clock,
  'Talent Consulting': Compass,
  'Diversity & Inclusion Initiatives': Users,
  'Campus Recruitment': GraduationCap,
  'Global Talent Acquisition': Globe2,
  // Talent Sourcing & Acquisition
  'Existing Data Bank': Database,
  'Leveraging Social Media': Share2,
  'Strategic Banner Advertising': Megaphone,
  'University Outreach': GraduationCap,
  'Assistance from Sub Agencies': Building2,
  'Campaigns to Remote Areas': MapPin,
  'Employee Referral Program': UserPlus,
  // Entry to Training Hub
  'Comprehensive Skills Development': Layers,
  'Professional Certification Courses': BadgeCheck,
  'Customized Corporate Training': SlidersHorizontal,
  'Career Guidance & Mentorship': Target,
  'Online & Blended Learning': Laptop,
};

function ServiceContent({ service }: { service: ServiceItem }) {
  const count = service.subItems.length;
  const remainder = count % 3;
  const ctaColSpan =
    remainder === 2 ? 'sm:col-span-1 lg:col-span-1' : remainder === 1 ? 'sm:col-span-1 lg:col-span-2' : '';

  const renderCtaCard = (inline: boolean) => {
    const content = (
      <>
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
          <div className="flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E31E24]" />
            <p className="text-[12.5px] sm:text-[13px] font-semibold uppercase tracking-[0.24em] text-[#F05A5F]">
              Tailored Engagement
            </p>
          </div>
          <h3 className="mt-3 font-display text-[1.28rem] font-medium leading-snug tracking-[-0.025em] text-white sm:text-[1.45rem]">
            Need a custom {service.title.toLowerCase()} plan?
          </h3>
          <p className="mt-2 max-w-xl text-[14.5px] leading-[1.65] text-[#B8B4B0]">
            Share your hiring timeline, target roles, and workforce requirements with our recruitment
            specialists.
          </p>
        </div>
        <div className={`relative z-10 ${inline ? 'mt-8' : 'shrink-0'}`}>
          <Link
            to="/contact"
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#E31E24] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#C2181E] hover:shadow-[0_16px_36px_-8px_rgba(227,30,36,0.72)] sm:w-auto"
          >
            <span>Discuss Your Requirements</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </>
    );

    if (inline) {
      return (
        <div
          className={`group/cta relative flex h-full flex-col justify-between overflow-hidden bg-[#0D0C0C] p-8 text-white sm:p-10 ${ctaColSpan}`}
        >
          {content}
        </div>
      );
    }

    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay: 0.08, ease: APPLE_EASE }}
        className="group/cta relative mt-8 flex flex-col gap-6 overflow-hidden rounded-[26px] border border-white/10 bg-[#0D0C0C] px-8 py-8 text-white shadow-[0_26px_64px_-32px_rgba(13,12,12,0.5)] sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-9"
      >
        {content}
      </motion.div>
    );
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
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
                Capabilities
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#0D0C0C]">
                What&apos;s Included
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#5C5957]">
                Structured end to end capabilities built to match your roles, compliance needs, and
                deployment timeline.
              </p>
            </div>
            <div className="shrink-0">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#DDDAD5] bg-white/90 px-4 py-2 text-xs font-medium tracking-wide text-[#2B2A29] tabular-nums shadow-[0_2px_10px_-4px_rgba(13,12,12,0.08)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E31E24]" />
                {String(count).padStart(2, '0')} Key Capabilities
              </span>
            </div>
          </div>

          {/* Monolithic architectural hairline bento frame */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.7, ease: APPLE_EASE }}
            className="mt-10 overflow-hidden rounded-[26px] border border-[#DDDAD5] bg-[#E3E1DC] shadow-[0_30px_70px_-38px_rgba(13,12,12,0.22),0_1px_0_rgba(255,255,255,0.8)_inset]"
          >
            <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
              {service.subItems.map((item, idx) => {
                const Icon = CAPABILITY_ICONS[item.title] ?? Sparkles;
                return (
                  <article
                    key={item.title}
                    className="group relative flex h-full flex-col overflow-hidden bg-white p-8 transition-colors duration-300 hover:bg-[#FCFBF9] sm:p-9 lg:p-10"
                  >
                    {/* Subtle hover radial crimson bloom from top-left */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(280px_circle_at_0%_0%,rgba(227,30,36,0.06),transparent_68%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    {/* Precision left crimson accent bar on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-[#E31E24] transition-transform duration-500 ease-out group-hover:scale-y-100"
                    />

                    {/* Top row: sculpted circular icon medallion + oversized editorial ghost numeral */}
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E6E4E0] bg-[#F7F6F4] text-[#2B2A29] shadow-[0_4px_14px_-6px_rgba(13,12,12,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-300 group-hover:border-[#E31E24] group-hover:bg-[#E31E24] group-hover:text-white group-hover:shadow-[0_12px_26px_-8px_rgba(227,30,36,0.5)]">
                        <Icon className="h-[19px] w-[19px]" strokeWidth={1.75} />
                      </div>
                      <span
                        aria-hidden="true"
                        className="select-none font-display text-[3rem] font-medium leading-[0.88] tracking-[-0.045em] text-[#EEECE8] tabular-nums transition-colors duration-300 group-hover:text-[#F6D6D7]"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    {/* Expanding crimson divider rule */}
                    <div className="relative z-10 mt-9 flex items-center">
                      <span className="h-[2px] w-6 bg-[#E31E24] transition-all duration-500 ease-out group-hover:w-12" />
                      <span className="h-px flex-1 bg-[#F0EEEA] transition-colors duration-300 group-hover:bg-[#E8E4DF]" />
                    </div>

                    {/* Title & crisp left-aligned description */}
                    <div className="relative z-10 mt-5 flex flex-1 flex-col">
                      <h3 className="font-display text-[1.16rem] font-medium leading-snug tracking-[-0.025em] text-[#0D0C0C] transition-colors duration-300 group-hover:text-[#111010] sm:text-[1.24rem]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.72] text-[#5C5957]">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}

              {remainder !== 0 && renderCtaCard(true)}
            </div>
          </motion.div>

          {remainder === 0 && renderCtaCard(false)}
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
