import React, { useState } from 'react';

interface LocationMapCardProps {
  title?: string;
  subtitle?: string;
  query?: string;
  mapsUrl?: string;
  compact?: boolean;
  showIframe?: boolean;
}

export const LocationMapCard: React.FC<LocationMapCardProps> = ({
  title = 'The Joint Khebab Location',
  subtitle = 'Close to P3 Hostel, KNUST, Kumasi',
  query = 'P3 Hostel, KNUST, Kumasi',
  mapsUrl = 'https://maps.app.goo.gl/uYhgve5txNbswnwCA',
  compact = false,
  showIframe = true,
}) => {
  const [copied, setCopied] = useState(false);

  const encodedQuery = encodeURIComponent(query);
  const targetGoogleMapsUrl = mapsUrl || `https://maps.app.goo.gl/uYhgve5txNbswnwCA`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=P3+Hostel+KNUST+Kumasi`;
  const embedUrl = `https://maps.google.com/maps?q=${encodedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(subtitle);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleOpenGoogleMaps = () => {
    window.open(targetGoogleMapsUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full bg-[#141414] border border-outline-variant rounded-2xl overflow-hidden shadow-xl transition-all hover:border-primary/50 group">
      {/* Header Bar */}
      <div className="p-4 bg-surface-container-low border-b border-outline-variant flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              location_on
            </span>
          </div>
          <div>
            <h4 className="font-headline-md text-sm font-bold text-on-surface flex items-center gap-1.5">
              {title}
              <span className="text-[10px] bg-primary/20 text-primary-container px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
                KNUST Hub
              </span>
            </h4>
            <p className="font-body-md text-xs text-on-surface-variant flex items-center gap-1 mt-0.5">
              <span>{subtitle}</span>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            type="button"
            className="text-xs bg-surface-variant hover:bg-surface-variant/80 text-on-surface px-2.5 py-1.5 rounded-lg border border-outline-variant/60 flex items-center gap-1 transition-colors"
            title="Copy address"
          >
            <span className="material-symbols-outlined text-[15px]">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span className="text-[11px] font-medium">{copied ? 'Copied!' : 'Copy'}</span>
          </button>

          <button
            onClick={handleOpenGoogleMaps}
            type="button"
            className="text-xs bg-primary hover:bg-primary-container text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-[0_0_12px_rgba(255,87,26,0.35)] transition-all hover:scale-105 active:scale-95"
          >
            <span>Google Maps</span>
            <span className="material-symbols-outlined text-[15px]">open_in_new</span>
          </button>
        </div>
      </div>

      {/* Map View Container */}
      <div className={`relative ${compact ? 'h-48' : 'h-64 sm:h-72'} w-full overflow-hidden bg-[#101010]`}>
        {showIframe ? (
          <div className="relative w-full h-full">
            <iframe
              title="Google Map Location"
              src={embedUrl}
              className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 contrast-125 opacity-85 hover:opacity-100 transition-opacity"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Clickable Overlay with Pin & Directions Badge */}
            <div
              onClick={handleOpenGoogleMaps}
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 cursor-pointer flex flex-col justify-between p-4 group-hover:from-black/70 transition-all pointer-events-auto"
            >
              {/* Top Pill */}
              <div className="self-end">
                <span className="inline-flex items-center gap-1.5 bg-black/75 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/20 shadow-lg group-hover:border-primary transition-colors">
                  <span className="material-symbols-outlined text-primary text-[14px]">near_me</span>
                  Tap map to open Google Maps
                </span>
              </div>

              {/* Bottom Info Banner */}
              <div className="bg-[#181818]/95 backdrop-blur-md border border-outline-variant/60 p-3 rounded-xl flex items-center justify-between gap-3 shadow-2xl">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex items-center justify-center">
                    <span className="w-3.5 h-3.5 rounded-full bg-primary animate-ping absolute opacity-75" />
                    <span className="w-3 h-3 rounded-full bg-primary relative" />
                  </div>
                  <div>
                    <p className="font-button-text text-xs text-on-surface font-bold">
                      The Joint Khebab • P3 Hostel, KNUST
                    </p>
                    <p className="text-[11px] text-on-surface-variant">
                      Click for live directions, ETA & satellite view
                    </p>
                  </div>
                </div>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="bg-primary/20 hover:bg-primary/30 text-primary-container text-xs font-bold px-3 py-1.5 rounded-lg border border-primary/40 flex items-center gap-1 transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-[16px]">directions</span>
                  <span className="hidden sm:inline">Directions</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* Stylized SVG Map Fallback */
          <div
            onClick={handleOpenGoogleMaps}
            className="w-full h-full relative cursor-pointer flex flex-col items-center justify-center p-6 bg-[#161616]"
          >
            <div className="relative mb-3 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 animate-ping absolute" />
              <div className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center border border-primary/50 text-primary relative">
                <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  location_on
                </span>
              </div>
            </div>
            <h5 className="font-headline-md text-sm font-bold text-on-surface text-center">
              Close to P3 Hostel, KNUST, Kumasi
            </h5>
            <p className="font-body-md text-xs text-on-surface-variant text-center mt-1">
              Tap anywhere to view on Google Maps & get turn-by-turn directions
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
