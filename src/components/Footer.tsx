import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import EmbeddedLocationMap from './EmbeddedLocationMap';
import { COMPANY_INFO, SERVICES } from '../data/siteData';

export default function Footer() {
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);

  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Destinations', to: '/destinations' },
    { label: 'Industries', to: '/industries' },
    { label: 'Clients', to: '/clients' },
    { label: 'Our process', to: '/process' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="relative bg-[#070707] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10 pt-14 sm:pt-20 pb-10">
        {/* Top Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 pb-12 sm:pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="on-dark" />
            </Link>
            <p className="text-justify [text-align-last:left] [text-justify:inter-word] text-[13.5px] leading-[1.72] tracking-[-0.005em] text-[#ADAAA6] max-w-md lg:max-w-[380px]">
              {COMPANY_INFO.secondaryTagline} Delivering ethical, transparent international
              recruitment, talent sourcing, and workforce preparation connecting Nepal with trusted
              global employers.
            </p>
            <a
              href="https://www.tiktok.com/@dikshya.overseas"
              target="_blank"
              rel="noreferrer"
              aria-label="Dikshya Overseas on TikTok"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-white hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 fill-current"
              >
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.8-1.36 3.94-1.32 1.91-3.63 3.16-5.95 3.2-1.43.08-2.86-.31-4.08-1.05-2.02-1.23-3.39-3.51-3.6-5.87-.02-.5-.03-1.01-.01-1.51.18-1.92 1.13-3.79 2.65-4.99 1.73-1.41 4.13-2.05 6.32-1.5.02 1.48-.04 2.96-.04 4.44-1-.32-2.17-.23-3.02.38-.62.42-1.09 1.09-1.24 1.82-.13.55-.1 1.13.06 1.67.39 1.25 1.78 2.08 3.09 1.88.87-.13 1.69-.64 2.14-1.4.15-.26.32-.52.33-.83.08-1.47.05-2.94.06-4.41.01-3.3-.01-6.59.02-9.89.01-.37.03-.74.05-1.1z" />
              </svg>
            </a>
          </div>

          {/* Quick Links + Our Services (2-col side-by-side on mobile/tablet, separate columns on desktop) */}
          <div className="grid grid-cols-2 gap-6 sm:col-span-2 lg:col-span-4 lg:px-2">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white mb-4 sm:mb-5">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-block py-0.5 text-[#ADAAA6] transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white mb-4 sm:mb-5">
                Our Services
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services/${service.id}`}
                      className="inline-block py-0.5 text-[#ADAAA6] transition-colors hover:text-white"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Responsive Embedded Location Map */}
          <div className="min-w-0 pl-4 sm:col-span-2 sm:pl-6 lg:col-span-4 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white mb-4 sm:mb-5">
              Head Office
            </h3>
            <ul className="space-y-2.5 text-sm text-[#ADAAA6]">
              <li className="flex items-start gap-2.5 min-w-0">
                <MapPin className="h-4 w-4 text-[#E31E24] shrink-0 mt-0.5" />
                <span className="break-words">{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Phone className="h-4 w-4 text-[#E31E24] shrink-0" />
                <a href={COMPANY_INFO.phoneHref} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 text-[#E31E24] shrink-0" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="hover:text-white transition-colors break-all sm:break-normal"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 min-w-0">
                <Globe className="h-4 w-4 text-[#E31E24] shrink-0" />
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors break-all sm:break-normal"
                >
                  www.dikshyaoverseas.com
                </a>
              </li>
            </ul>

            <EmbeddedLocationMap variant="compact" />
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="flex flex-col gap-5 pt-7 sm:pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#999592]">
            <span>
              © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
            </span>
            <span>Licence No. {COMPANY_INFO.licenceNo}</span>
            <span>Reg. No. {COMPANY_INFO.registrationNo}</span>
            <span>PAN {COMPANY_INFO.panNo}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 self-end text-xs text-[#999592] sm:ml-auto sm:self-auto">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="py-1 hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="py-1 hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {policyModal && (
        <div
          data-lenis-prevent
          onClick={() => setPolicyModal(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/15 bg-[#181717] p-6 sm:p-7 text-white shadow-2xl"
          >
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
            <h4 className="font-display text-2xl font-medium mb-4">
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
