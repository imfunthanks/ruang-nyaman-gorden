"use client";

import { Button } from "@/components/ui";
import { finalCTAContent, WHATSAPP_LINK } from "@/data/content";
import { useReducedMotion, useInView } from "@/lib/hooks";

function ChatIcon() {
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
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export function FinalCTA() {
  const prefersReducedMotion = useReducedMotion();
  const [containerRef, isInView] = useInView<HTMLDivElement>();

  return (
    <section className="py-12 mb-8" aria-labelledby="cta-heading">
      <div
        ref={containerRef}
        className={`bg-surface rounded-3xl p-8 md:p-12 text-center shadow-soft border border-primary/5 flex flex-col items-center gap-6 ${
          prefersReducedMotion
            ? "opacity-100"
            : isInView
              ? "animate-scale-in"
              : "opacity-0"
        }`}
      >
        <div className="flex flex-col gap-2">
          <h2 id="cta-heading" className="font-heading font-bold text-text-main">
            {finalCTAContent.title}
          </h2>
          <p className="text-text-muted">{finalCTAContent.subtitle}</p>
        </div>
        <Button
          href={WHATSAPP_LINK}
          size="lg"
          external
          ariaLabel="Konsultasi gratis sekarang via WhatsApp (buka di tab baru)"
        >
          <ChatIcon />
          {finalCTAContent.buttonText}
        </Button>
      </div>
    </section>
  );
}
