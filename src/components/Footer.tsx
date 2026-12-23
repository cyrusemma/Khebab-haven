import React from 'react';
import { MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatClock } from '../utils/formatters';
import { BRAND } from '../data/initialData';

export const Footer: React.FC = () => {
  const { settings } = useStore();
  return (
    <footer className="mt-auto bg-onion pb-28 pt-12 text-white md:pb-12">
      <div className="page grid gap-8 md:grid-cols-[2fr_1fr_auto] md:items-start">
        <div>
          <h2 className="font-sign text-xl">Find the grill</h2>
          <p className="mt-2">{settings.branchAddress}</p>
          {settings.googleMapsUrl && (
            <a
              href={settings.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-4 bg-kiosk text-onion hover:bg-white focus-visible:outline-white"
            >
              <MapPin size={20} /> Open in Google Maps
            </a>
          )}
        </div>
        <div>
          <h2 className="font-bold">Opening hours</h2>
          <p className="mt-2">
            Every day, {formatClock(settings.openingTime)} to {formatClock(settings.closingTime)}
          </p>
        </div>
        <a href="#/staff" className="inline-flex min-h-[44px] items-center underline underline-offset-4 focus-visible:outline-white md:min-h-0">
          Staff area
        </a>
      </div>
      <p className="page mt-10 text-sm text-white/80">
        © {new Date().getFullYear()} {BRAND}
      </p>
    </footer>
  );
};
