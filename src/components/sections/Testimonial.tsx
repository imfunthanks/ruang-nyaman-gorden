"use client";

import { testimonial } from "@/data/content";
import { useReducedMotion, useInView } from "@/lib/hooks";

function QuoteIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary/20"
      aria-hidden="true"
    >
      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V21c0 1 0 1 1 1z" />
      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
    </svg>
  );
}

export function Testimonial() {
  const prefersReducedMotion = useReducedMotion();
  const [containerRef, isInView] = useInView<HTMLDivElement>();

  return (
    <section className="py-12 px-4" aria-labelledby="testimonial-heading">
      <h2 id="testimonial-heading" className="sr-only">Testimoni Pelanggan</h2>
      <figure
        ref={containerRef}
        className={`max-w-2xl mx-auto text-center relative prose ${
          prefersReducedMotion
            ? "opacity-100"
            : isInView
              ? "animate-fade-in-up"
              : "opacity-0"
        }`}
      >
        <div
          className={`absolute -top-8 -left-4 md:-left-12 transition-transform duration-500 ${
            isInView ? "scale-100" : "scale-75"
          }`}
          aria-hidden="true"
        >
          <QuoteIcon />
        </div>
        <blockquote className="font-heading italic text-text-main leading-relaxed mb-6 relative z-10">
          <p>&ldquo;{testimonial.quote}&rdquo;</p>
        </blockquote>
        <figcaption className="not-italic font-bold text-text-muted tracking-wide">
          — {testimonial.author}
        </figcaption>
      </figure>
    </section>
  );
}
