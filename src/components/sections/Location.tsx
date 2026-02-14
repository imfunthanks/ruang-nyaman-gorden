"use client";

import { locationContent, WHATSAPP_LINK } from "@/data/content";
import { useReducedMotion, useInView } from "@/lib/hooks";

function LocationPinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

function AestheticMap() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/10">
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9F7F2" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#EDE8DC" stopOpacity="0.9" />
          </linearGradient>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.1" />
          </filter>
        </defs>
        
        <rect x="0" y="0" width="400" height="300" fill="url(#mapGradient)" />
        
        <path
          d="M50 80 Q100 60 150 85 Q200 110 250 90 Q300 70 350 95"
          fill="none"
          stroke="#8C7B6C"
          strokeWidth="2"
          strokeOpacity="0.3"
          strokeLinecap="round"
        />
        <path
          d="M30 150 Q80 130 140 155 Q200 180 260 160 Q320 140 380 165"
          fill="none"
          stroke="#8C7B6C"
          strokeWidth="1.5"
          strokeOpacity="0.2"
          strokeLinecap="round"
        />
        <path
          d="M60 220 Q110 200 170 225 Q230 250 290 230 Q350 210 390 235"
          fill="none"
          stroke="#8C7B6C"
          strokeWidth="2"
          strokeOpacity="0.3"
          strokeLinecap="round"
        />
        
        <path
          d="M80 50 L80 250"
          fill="none"
          stroke="#8C7B6C"
          strokeWidth="1"
          strokeOpacity="0.15"
          strokeDasharray="4 4"
        />
        <path
          d="M200 30 L200 270"
          fill="none"
          stroke="#8C7B6C"
          strokeWidth="1"
          strokeOpacity="0.15"
          strokeDasharray="4 4"
        />
        <path
          d="M320 40 L320 260"
          fill="none"
          stroke="#8C7B6C"
          strokeWidth="1"
          strokeOpacity="0.15"
          strokeDasharray="4 4"
        />
        
        <circle cx="80" cy="100" r="6" fill="#8C7B6C" fillOpacity="0.3" />
        <circle cx="150" cy="180" r="8" fill="#8C7B6C" fillOpacity="0.25" />
        <circle cx="280" cy="130" r="5" fill="#8C7B6C" fillOpacity="0.3" />
        <circle cx="340" cy="200" r="7" fill="#8C7B6C" fillOpacity="0.25" />
        
        <g filter="url(#shadow)">
          <circle cx="200" cy="150" r="24" fill="#8C7B6C" fillOpacity="0.15" />
          <circle cx="200" cy="150" r="16" fill="#8C7B6C" fillOpacity="0.25" />
          <circle cx="200" cy="150" r="8" fill="#8C7B6C" />
          <circle cx="200" cy="150" r="3" fill="#FFFFFF" />
        </g>
        
        <g className="animate-pulse" style={{ animationDuration: "2s" }}>
          <circle cx="200" cy="150" r="30" fill="none" stroke="#8C7B6C" strokeWidth="1" strokeOpacity="0.3" />
        </g>
        
        <text
          x="200"
          y="195"
          textAnchor="middle"
          fill="#4A4238"
          fontSize="11"
          fontFamily="Playfair Display, serif"
          fontWeight="600"
        >
          Tasikmalaya
        </text>
        <text
          x="200"
          y="210"
          textAnchor="middle"
          fill="#6B6357"
          fontSize="9"
          fontFamily="Lato, sans-serif"
        >
          Jawa Barat
        </text>
        
        <g fillOpacity="0.4" fontFamily="Lato, sans-serif" fontSize="8" fill="#6B6357">
          <text x="120" y="90">Tasik Utara</text>
          <text x="270" y="100">Tasik Timur</text>
          <text x="100" y="200">Tasik Selatan</text>
          <text x="280" y="190">Tasik Barat</text>
          <text x="330" y="240">Ciamis</text>
        </g>
        
        <g fill="#8C7B6C" fillOpacity="0.5">
          <circle cx="130" cy="85" r="3" />
          <circle cx="280" cy="95" r="3" />
          <circle cx="115" cy="195" r="3" />
          <circle cx="290" cy="185" r="3" />
          <circle cx="330" cy="235" r="3" />
        </g>
      </svg>
      
      <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-soft">
        <p className="text-xs text-text-muted">Area Layanan</p>
        <p className="text-sm font-bold text-text-main">Tasikmalaya + Sekitarnya</p>
      </div>
    </div>
  );
}

export function Location() {
  const prefersReducedMotion = useReducedMotion();
  const [containerRef, isInView] = useInView<HTMLDivElement>();
  const [areasRef, areasInView] = useInView<HTMLDivElement>();

  return (
    <section className="py-12" aria-labelledby="location-heading">
      <div
        ref={containerRef}
        className={`bg-surface rounded-3xl p-6 md:p-10 shadow-soft border border-primary/5 ${
          prefersReducedMotion
            ? "opacity-100"
            : isInView
              ? "animate-fade-in-up"
              : "opacity-0"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-6">
            <div>
              <h2 id="location-heading" className="font-heading font-bold text-text-main mb-2">
                {locationContent.title}
              </h2>
              <p className="text-text-muted">
                {locationContent.subtitle}
              </p>
            </div>

            <div
              ref={areasRef}
              className="grid grid-cols-2 gap-3"
            >
              {locationContent.areas.map((area, index) => (
                <div
                  key={area.name}
                  className={`flex items-start gap-2 p-3 rounded-xl bg-background-cream/50 border border-primary/5 transition-all duration-300 hover:bg-background-cream hover:border-primary/10 hover:shadow-soft ${
                    prefersReducedMotion
                      ? "opacity-100"
                      : areasInView
                        ? "animate-fade-in-up"
                        : "opacity-0"
                  }`}
                  style={{
                    animationDelay: prefersReducedMotion ? undefined : `${index * 50}ms`,
                  }}
                >
                  <span className="text-primary mt-0.5 flex-shrink-0">
                    <MapPinIcon />
                  </span>
                  <div>
                    <h3 className="font-bold text-sm text-text-main">{area.name}</h3>
                    <p className="text-xs text-text-muted">{area.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-text-main">
                <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <LocationPinIcon />
                </span>
                <span className="text-sm">{locationContent.address}</span>
              </div>
              <a
                href={`tel:${locationContent.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-text-main hover:text-primary transition-colors"
              >
                <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                  <PhoneIcon />
                </span>
                <span className="text-sm font-medium">{locationContent.phone}</span>
              </a>
            </div>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl bg-accent/30 border border-primary/10 hover:bg-accent/50 transition-colors group"
            >
              <span className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
              </span>
              <div className="flex-1">
                <p className="text-sm font-bold text-text-main">Di luar area layanan?</p>
                <p className="text-xs text-text-muted">Tanyakan saja pada kami, mungkin kami bisa membantu!</p>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary flex-shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="flex items-center">
            <AestheticMap />
          </div>
        </div>
      </div>
    </section>
  );
}
