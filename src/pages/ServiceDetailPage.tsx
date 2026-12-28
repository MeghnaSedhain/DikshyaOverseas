import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import FinalCtaSection from '../components/FinalCtaSection';
import { SERVICES } from '../data/siteData';
import type { ServiceItem } from '../data/siteData';

function ServiceContent({ service }: { service: ServiceItem }) {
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E31E24]">
              {service.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-4xl">
              {service.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#54514F]">{service.description}</p>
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

      <section data-nav-theme="light" className="bg-[#F8F8F7] py-16 text-[#0D0C0C] sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E31E24]">
              What We Offer
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              {service.title}
            </h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.subItems.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#E5E5E3] bg-white p-5"
              >
                <h3 className="font-semibold text-[#0D0C0C]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#54514F]">{item.description}</p>
              </article>
            ))}
          </div>
          <Link
            to="/contact"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#E31E24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C2181E]"
          >
            Discuss Your Requirements <ArrowRight className="h-4 w-4" />
          </Link>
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
      <FinalCtaSection />
    </PageTransition>
  );
}
