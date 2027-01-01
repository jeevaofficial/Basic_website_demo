import { useState } from 'react';
import { Bus, Car, Map as MapIcon, MapPin, Navigation } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/siteData';

interface MapCardProps {
  variant?: 'compact' | 'detailed';
}

export function MapCard({ variant = 'compact' }: MapCardProps) {
  const [showDirections, setShowDirections] = useState(false);

  return (
    <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden shadow-sm flex flex-col">
      <div className="relative bg-light-surface-container-low min-h-60 flex flex-col justify-between p-gutter-md">
        {/* Subtle Street Grid Graphic */}
        <svg
          className="absolute inset-0 w-full h-full text-light-outline-variant/45 pointer-events-none"
          viewBox="0 0 400 240"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 60 H400 M0 130 H400 M0 190 H400 M90 0 V240 M200 0 V240 M310 0 V240"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M0 100 L400 80" stroke="currentColor" strokeWidth="3" />
          <circle cx="200" cy="110" r="34" fill="currentColor" fillOpacity="0.2" />
        </svg>

        <div className="relative z-10 self-start rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1 flex items-center gap-1.5 shadow-sm">
          <MapIcon className="w-4 h-4 text-light-primary" aria-hidden="true" />
          <span className="font-label text-label-sm uppercase text-light-primary">
            Google Maps Embed
          </span>
        </div>

        <div className="relative z-10 self-center flex flex-col items-center gap-1 my-4">
          <div className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shadow-md">
            <MapPin className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="rounded-sm bg-light-surface-container-lowest border border-light-outline-variant px-2.5 py-1 font-label text-label-sm text-light-primary shadow-sm">
            Lumen Learning Hub
          </span>
        </div>

        {variant === 'compact' && (
          <div className="relative z-10 flex items-center justify-between gap-2 rounded-sm bg-light-surface-container-lowest/95 border border-light-outline-variant px-3 py-2">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {STUDIO_CONTACT.addressShort}
            </span>
            <button
              type="button"
              onClick={() => setShowDirections((prev) => !prev)}
              className="font-label text-label-sm uppercase text-light-primary hover:underline shrink-0 cursor-pointer"
            >
              {showDirections ? 'Hide Info' : 'Directions'}
            </button>
          </div>
        )}
      </div>

      {variant === 'detailed' && (
        <div className="p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="font-title text-title-md text-light-primary">
              {STUDIO_CONTACT.studioName}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              {STUDIO_CONTACT.directionsHint}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowDirections((prev) => !prev)}
            className="font-label text-label-sm uppercase text-light-primary hover:underline shrink-0 cursor-pointer"
          >
            {showDirections ? 'Hide Info' : 'Directions'}
          </button>
        </div>
      )}

      {showDirections && (
        <div className="p-gutter-md border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-3">
          <div className="flex items-start gap-2.5 text-body-sm text-light-on-surface">
            <Navigation className="w-4 h-4 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              Located at <strong>{STUDIO_CONTACT.addressFull}</strong>, second floor above Alder
              Grove Bookshop. Elevator access is available from the main courtyard.
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-body-sm text-light-on-surface-variant">
            <div className="flex items-start gap-2 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant p-2.5">
              <Car className="w-4 h-4 text-light-secondary mt-0.5 shrink-0" aria-hidden="true" />
              <span>Free 2-hour street parking along Alder Grove Lane and SW 10th Ave.</span>
            </div>
            <div className="flex items-start gap-2 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant p-2.5">
              <Bus className="w-4 h-4 text-light-secondary mt-0.5 shrink-0" aria-hidden="true" />
              <span>2-minute walk from the Central Library streetcar and bus stop.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
