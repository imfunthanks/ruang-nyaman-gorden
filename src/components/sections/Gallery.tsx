"use client";

import { ComparisonSlider } from "@/components/ui";
import { galleryItems } from "@/data/content";
import { useReducedMotion, useStaggeredInView } from "@/lib/hooks";

export function Gallery() {
  const prefersReducedMotion = useReducedMotion();
  const [containerRef, isInView, delays] = useStaggeredInView(
    galleryItems.length,
    100
  );

  return (
    <section className="py-12 flex flex-col gap-10" aria-labelledby="gallery-heading">
      <div className="text-center mb-4">
        <h2 id="gallery-heading" className="font-heading font-bold text-text-main">
          Perubahan yang Bisa Kamu Lihat
        </h2>
        <p className="text-text-muted mt-2 prose mx-auto">
          Geser slider untuk melihat transformasi di berbagai ruangan.
        </p>
      </div>

      <ul
        ref={containerRef as React.RefObject<HTMLUListElement>}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6"
        role="list"
      >
        {galleryItems.map((item, index) => (
          <li
            key={item.id}
            className={`flex flex-col gap-3 group card-hover ${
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
            <div className="aspect-[4/5] rounded-xl overflow-hidden relative shadow-soft bg-surface">
              <ComparisonSlider
                beforeSrc={item.beforeSrc}
                afterSrc={item.afterSrc}
                beforeAlt={item.beforeAlt}
                afterAlt={item.afterAlt}
                label={`Perbandingan ${item.title} sebelum dan sesudah`}
              />
            </div>
            <h3 className="text-center font-bold text-text-main transition-colors duration-200 group-hover:text-primary">
              {item.title}
            </h3>
          </li>
        ))}
      </ul>
    </section>
  );
}
