import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { OfficialCertificate } from '../data/siteData';

interface CertificateLightboxProps {
  certificates: OfficialCertificate[];
  activeCert: OfficialCertificate | null;
  onSelect: (cert: OfficialCertificate | null) => void;
}

export default function CertificateLightbox({
  certificates,
  activeCert,
  onSelect,
}: CertificateLightboxProps) {
  const activeIndex = activeCert
    ? certificates.findIndex((c) => c.id === activeCert.id)
    : -1;
  const authorityLines = activeCert?.authority.split(' · ') ?? [];

  const goPrev = () => {
    if (activeIndex < 0 || certificates.length < 2) return;
    const nextIdx = (activeIndex - 1 + certificates.length) % certificates.length;
    onSelect(certificates[nextIdx]);
  };

  const goNext = () => {
    if (activeIndex < 0 || certificates.length < 2) return;
    const nextIdx = (activeIndex + 1) % certificates.length;
    onSelect(certificates[nextIdx]);
  };

  useEffect(() => {
    if (!activeCert) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelect(null);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {activeCert && (
        <motion.div
          key="cert-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-lenis-prevent
          onClick={() => onSelect(null)}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white text-[#0D0C0C] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E3] px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E31E24]">
                  {activeCert.numberLabel} {activeCert.number}
                </p>
                <h4 className="mt-0.5 font-display text-lg sm:text-xl font-medium text-[#0D0C0C]">
                  {activeCert.title}
                </h4>
                <p className="mt-0.5 flex flex-col text-xs text-[#63605E]">
                  {authorityLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                  <span>Issued {activeCert.issuedDate}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelect(null)}
                aria-label="Close certificate preview"
                className="shrink-0 rounded-full bg-[#ECECEB] p-2 text-[#0D0C0C] transition-colors hover:bg-[#E31E24] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Large Image Canvas */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#F4F4F2] p-3 sm:p-6">
              {certificates.length > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous certificate"
                  className="fixed sm:absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D8D4] bg-white/95 text-[#0D0C0C] shadow-md transition-colors hover:border-[#E31E24] hover:bg-[#E31E24] hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <img
                src={activeCert.image}
                alt={activeCert.title}
                className="mx-auto max-h-[76vh] max-w-full rounded-lg object-contain shadow-lg"
              />

              {certificates.length > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next certificate"
                  className="fixed sm:absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D8D8D4] bg-white/95 text-[#0D0C0C] shadow-md transition-colors hover:border-[#E31E24] hover:bg-[#E31E24] hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
