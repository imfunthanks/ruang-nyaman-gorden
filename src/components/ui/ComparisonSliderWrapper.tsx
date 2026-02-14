"use client";

import dynamic from "next/dynamic";

const ComparisonSlider = dynamic(
  () =>
    import("@/components/ui/ComparisonSlider").then(
      (mod) => mod.ComparisonSlider
    ),
  { ssr: false }
);

export { ComparisonSlider };
