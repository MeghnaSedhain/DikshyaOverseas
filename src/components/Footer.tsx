import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Phone, MapPin, Globe, ArrowUpRight, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO, SERVICES } from '../data/siteData';
import { scrollToTopInstant } from './SmoothScroll';

export default function Footer() {
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Global Destinations', to: '/destinations' },
    { label: 'Industries', to: '/industries' },
    { label: 'Recruitment Process', to: '/process' },
    { label: 'Clientele', to: '/clients' },
    { label: 'News & Media', to: '/news' },
    { label: 'Contact', to: '/contact' },
  ];

  const featuredIndustries = [
    'Construction & Contracting',
    'Operation & Maintenance',
    'Oil & Gas',
    'Hospitality',
    'Manufacturing',
    'Health Sector',
    'Transport & Shipping',
    'Facility Management',
  ];

  return (
    <footer className="relative bg-[#070707] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10 pt-20 pb-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="on-dark" />
            </Link>
            <p className="text-sm leading-relaxed text-[#ADAAA6] max-w-sm">
              {COMPANY_INFO.secondaryTagline} Delivering ethical, transparent international recruitment,
              talent sourcing, and workforce preparation connecting Nepal with trusted global employers.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {COMPANY_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-[#E31E24] hover:text-white"
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D2CF] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#ADAAA6] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Industries */}
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D2CF] mb-4">
                Our Services
              </h3>
              <ul className="space-y-2 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services/${service.id}`}
                      className="text-[#ADAAA6] transition-colors hover:text-white"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D2CF] mb-3">
                Key Industries
              </h3>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-[#999592]">
                {featuredIndustries.map((ind) => (
                  <Link
                    key={ind}
                    to="/industries"
                    className="hover:text-white transition-colors"
                  >
                    {ind}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Contact & Location Map */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D2CF] mb-5">
              Head Office
            </h3>
            <ul className="space-y-3 text-sm text-[#ADAAA6]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E31E24] shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#E31E24] shrink-0" />
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#E31E24] shrink-0" />
                <a href={COMPANY_INFO.emailHref} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[#E31E24] shrink-0" />
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  www.dikshyaoverseas.com
                </a>
              </li>
            </ul>

            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block overflow-hidden rounded-lg border border-white/15 bg-[#2B2A29]/40 transition-colors hover:border-[#E31E24]"
            >
              <div className="flex items-center justify-between px-3.5 py-2.5 text-xs font-medium text-white/85">
                <span>View on Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#E31E24]" />
              </div>
            </a>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top */}
        <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#999592]">
            <span>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.</span>
            <span>Licence No. {COMPANY_INFO.licenceNo}</span>
            <span>Reg. No. {COMPANY_INFO.registrationNo}</span>
            <span>PAN {COMPANY_INFO.panNo}</span>
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>

          <button
            type="button"
            onClick={() => scrollToTopInstant()}
            className="group inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition-all hover:border-[#E31E24] hover:bg-[#E31E24] cursor-pointer"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* Policy Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#181717] p-7 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setPolicyModal(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4D2CF] mb-2">
              {COMPANY_INFO.legalName}
            </p>
            <h4 className="font-display text-2xl font-bold mb-4">
              {policyModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h4>
            <p className="text-sm leading-relaxed text-[#D2CFCC]">
              {policyModal === 'privacy'
                ? 'Information submitted through our inquiry forms is used strictly by Dikshya Overseas Pvt. Ltd. to respond to employer staffing requests, candidate inquiries, and official recruitment correspondence. We do not sell or distribute personal contact data to unauthorized third parties. For data inquiries, email info@dikshyaoverseas.com.'
                : 'Content on this website provides general corporate information regarding Dikshya Overseas Pvt. Ltd. services, sectors, and destination corridors. Specific employment roles, terms, and deployment conditions are governed solely by verified demand documents, official contracts, and applicable foreign employment regulations.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
