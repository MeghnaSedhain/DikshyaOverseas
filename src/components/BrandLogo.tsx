import React from 'react';

interface BrandLogoProps {
  variant?: 'on-dark' | 'on-light';
  className?: string;
}

/**
 * Renders the authentic official Dikshya Overseas Pvt. Ltd. logo
 * (`/logo-original.png`) without modifying or distorting the original mark.
 */
export default function BrandLogo({ variant = 'on-dark', className = '' }: BrandLogoProps) {
  if (variant === 'on-dark') {
    return (
      <span
        className={`inline-flex items-center rounded-full bg-white/96 px-3 py-1.5 sm:px-3.5 shadow-[0_6px_24px_-8px_rgba(9,9,9,0.55)] ring-1 ring-white/30 transition-all duration-300 ${className}`}
      >
        <img
          src="/logo-original.png"
          alt="Dikshya Overseas Pvt. Ltd."
          className="h-5 min-[360px]:h-6 w-auto object-contain sm:h-7"
          loading="eager"
          decoding="async"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center transition-all duration-300 ${className}`}>
      <img
        src="/logo-original.png"
        alt="Dikshya Overseas Pvt. Ltd."
        className="h-6 min-[360px]:h-7 w-auto object-contain sm:h-8"
        loading="eager"
        decoding="async"
      />
    </span>
  );
}
