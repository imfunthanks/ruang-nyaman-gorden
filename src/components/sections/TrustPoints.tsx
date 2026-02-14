"use client";

import { trustPoints } from "@/data/content";
import { useReducedMotion, useStaggeredInView } from "@/lib/hooks";

const iconMap: Record<string, React.ReactNode> = {
  straighten: (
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
      <path d="M2 12h20" />
      <path d="M6 8v8" />
      <path d="M10 8v8" />
      <path d="M14 8v8" />
      <path d="M18 8v8" />
    </svg>
  ),
  home: (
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
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  forum: (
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
      <path d="M12 3a9 9 0 1 0 9 9" />
      <path d="M21 3v6h-6" />
    </svg>
  ),
};

export function TrustPoints() {
  const prefersReducedMotion = useReducedMotion();
  const [containerRef, isInView, delays] = useStaggeredInView(
    trustPoints.length,
    80
  );

  return (
    <section className="py-12 border-t border-primary/10" aria-labelledby="trust-heading">
      <h2 id="trust-heading" className="sr-only">Keunggulan Layanan Kami</h2>
      <ul
        ref={containerRef as React.RefObject<HTMLUListElement>}
        className="grid grid-cols-3 gap-4 max-w-3xl mx-auto"
        role="list"
      >
        {trustPoints.map((point, index) => (
          <li
            key={point.icon}
            className={`flex flex-col items-center text-center gap-2 ${
              prefersReducedMotion
                ? "opacity-100"
                : isInView
                  ? "animate-fade-in-up"
                  : "opacity-0"
            }`}
            style={{
              animationDelay: prefersReducedMotion ? undefined : `${delays[index]}ms`,
            }}
          >
            <div
              className="w-12 h-12 rounded-full bg-surface border border-primary/20 flex items-center justify-center text-primary mb-1 shadow-sm transition-transform duration-300 hover:scale-110"
              aria-hidden="true"
            >
              {iconMap[point.icon]}
            </div>
            <h3 className="font-bold text-sm text-text-main">{point.title}</h3>
            <p className="text-xs text-text-muted hidden xs:block">
              {point.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
