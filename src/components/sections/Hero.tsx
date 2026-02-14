"use client";

import { Button, ComparisonSlider } from "@/components/ui";
import { heroContent, WHATSAPP_LINK } from "@/data/content";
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

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [titleRef, titleInView] = useInView<HTMLDivElement>();
  const [sliderContainerRef, sliderInView] = useInView<HTMLDivElement>();
  const [ctaRef, ctaInView] = useInView<HTMLDivElement>();

  return (
    <section className="pt-8 pb-12 flex flex-col gap-8 items-center text-center" aria-labelledby="hero-heading">
      <div
        ref={titleRef}
        className={`flex flex-col gap-4 max-w-2xl ${
          prefersReducedMotion
            ? "opacity-100"
            : titleInView
              ? "animate-fade-in-up"
              : "opacity-0"
        }`}
      >
        <h1 id="hero-heading" className="font-heading font-bold text-text-main">
          {heroContent.title}
        </h1>
        <p className="text-text-main/80 font-light leading-relaxed max-w-md mx-auto prose">
          {heroContent.subtitle}
        </p>
      </div>

      <div
        ref={sliderContainerRef}
        className={`w-full max-w-md aspect-[4/5] md:aspect-video relative ${
          prefersReducedMotion
            ? "opacity-100"
            : sliderInView
              ? "animate-scale-in stagger-1"
              : "opacity-0"
        }`}
      >
        <ComparisonSlider
          beforeSrc={heroContent.heroBeforeSrc}
          afterSrc={heroContent.heroAfterSrc}
          beforeAlt={heroContent.heroBeforeAlt}
          afterAlt={heroContent.heroAfterAlt}
          label="Perbandingan ruang tamu sebelum dan sesudah pemasangan gorden"
        />
      </div>

      <div
        ref={ctaRef}
        className={`w-full max-w-md ${
          prefersReducedMotion
            ? "opacity-100"
            : ctaInView
              ? "animate-fade-in-up stagger-2"
              : "opacity-0"
        }`}
      >
        <Button
          href={WHATSAPP_LINK}
          size="lg"
          external
          ariaLabel="Konsultasi gratis via WhatsApp (buka di tab baru)"
        >
          <ChatIcon />
          {heroContent.ctaText}
        </Button>
        <p className="mt-3 text-sm text-text-muted italic">
          {heroContent.ctaSubtext}
        </p>
      </div>
    </section>
  );
}
