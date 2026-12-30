import React from 'react';
import { Navigation } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

interface EmbeddedLocationMapProps {
  variant?: 'full' | 'compact';
  className?: string;
}

interface GoogleMapsEmbedProps {
  zoom: number;
}

const HQ_LAT = 27.7055678;
const HQ_LNG = 85.3511611;

function GoogleMapsEmbed({ zoom }: GoogleMapsEmbedProps) {
  const src = `https://maps.google.com/maps?q=${HQ_LAT},${HQ_LNG}&z=${zoom}&output=embed`;

  return (
    <iframe
      title="Google Maps showing Dikshya Overseas Pvt. Ltd. in Kathmandu"
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      style={{ width: '100%', height: '100%', display: 'block' }}
      className="border-0"
    />
  );
}

export default function EmbeddedLocationMap({
  variant = 'full',
  className = '',
}: EmbeddedLocationMapProps) {
  const directionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=27.7055678,85.3511611&destination_place_id=ChIJ_6R9XgAZ6zkRSzVCHLOKXDo';

  if (variant === 'compact') {
    return (
      <div
        className={`relative mt-4 w-full min-w-0 overflow-hidden rounded-xl border border-white/15 bg-[#151413] shadow-lg ${className}`}
      >
        <div className="relative h-[220px] w-full min-w-0 min-h-0 overflow-hidden sm:h-[240px] lg:h-[205px]">
          <GoogleMapsEmbed zoom={16} />
        </div>

        <div className="grid grid-cols-2 divide-x divide-white/10 border-t border-white/10 bg-[#1F1E1D]">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[42px] items-center justify-center gap-1.5 px-2.5 py-2 text-[11.5px] font-semibold text-white/90 transition-colors hover:bg-[#E31E24] hover:text-white"
          >
            <Navigation className="h-3.5 w-3.5 shrink-0 text-[#F05A5F]" />
            <span>Directions</span>
          </a>
          <a
            href={COMPANY_INFO.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[42px] items-center justify-center gap-1.5 px-2.5 py-2 text-[11.5px] font-semibold text-white/90 transition-colors hover:bg-[#E31E24] hover:text-white"
          >
            <span className="sm:hidden">Google Maps</span>
            <span className="hidden sm:inline">Open in Google Maps</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[16/10] w-full min-w-0 min-h-0 overflow-hidden rounded-2xl border border-[#DFDFDC] bg-white shadow-[0_24px_60px_-28px_rgba(13,12,12,0.18)] ${className}`}
    >
      <GoogleMapsEmbed zoom={17} />
    </div>
  );
}
