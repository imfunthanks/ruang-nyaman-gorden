"use client";

import { processSteps } from "@/data/content";
import { useReducedMotion, useStaggeredInView } from "@/lib/hooks";

export function Process() {
  const prefersReducedMotion = useReducedMotion();
  const [containerRef, isInView, delays] = useStaggeredInView(
    processSteps.length,
    120
  );

  return (
    <section className="py-12" aria-labelledby="process-heading">
      <h2 id="process-heading" className="font-heading font-bold text-text-main text-center mb-10">
        Cara Kerja
      </h2>
      <ol
        ref={containerRef as React.RefObject<HTMLOListElement>}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center relative"
        role="list"
      >
        <div
          className={`hidden md:block absolute top-6 left-[16%] right-[16%] h-[1px] bg-primary/20 -z-10 transition-opacity duration-500 ${
            isInView ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden="true"
        />
        {processSteps.map((step, index) => (
          <li
            key={step.number}
            className={`flex flex-col items-center gap-2 ${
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
              className="font-heading text-primary font-bold bg-background-cream px-4 z-10 text-4xl transition-transform duration-300 hover:scale-110"
              aria-hidden="true"
            >
              {step.number}.
            </div>
            <h3 className="font-bold text-text-main">{step.title}</h3>
            <p className="text-text-muted prose px-4">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
