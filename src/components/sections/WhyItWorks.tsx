"use client";

import { whyItWorksPoints } from "@/data/content";
import { useReducedMotion, useInView } from "@/lib/hooks";

export function WhyItWorks() {
  const prefersReducedMotion = useReducedMotion();
  const [containerRef, isInView] = useInView<HTMLDivElement>();

  return (
    <section className="py-12" aria-labelledby="why-heading">
      <div
        ref={containerRef}
        className={`bg-surface rounded-2xl p-8 shadow-soft border border-primary/5 ${
          prefersReducedMotion
            ? "opacity-100"
            : isInView
              ? "animate-scale-in"
              : "opacity-0"
        }`}
      >
        <h2 id="why-heading" className="font-heading font-bold text-text-main mb-6 text-center">
          Kenapa Gorden Kami Terlihat Cocok?
        </h2>
        <ul className="space-y-4 max-w-lg mx-auto prose" role="list">
          {whyItWorksPoints.map((point, index) => (
            <li
              key={index}
              className={`flex items-start gap-3 ${
                prefersReducedMotion
                  ? "opacity-100"
                  : isInView
                    ? "animate-fade-in-up"
                    : "opacity-0"
              }`}
              style={{
                animationDelay: prefersReducedMotion ? undefined : `${(index + 1) * 100}ms`,
              }}
            >
              <span className="text-primary text-lg leading-none mt-1" aria-hidden="true">◆</span>
              <span className="text-text-main leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
        <p className="text-center text-text-muted italic mt-8 text-sm">
          *Visualisasi desain tersedia saat konsultasi.
        </p>
      </div>
    </section>
  );
}
