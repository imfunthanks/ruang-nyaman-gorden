"use client";

import { memo, useCallback, useRef, useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useReducedMotion, useInView } from "@/lib/hooks";

interface ComparisonSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  className?: string;
  label?: string;
}

function ComparisonSliderComponent({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  className,
  label = "Perbandingan sebelum dan sesudah",
}: ComparisonSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const [containerRef, isVisible] = useInView<HTMLDivElement>();

  const moveSlider = useCallback((newValue: number) => {
    if (overlayRef.current && handleRef.current) {
      overlayRef.current.style.width = `${newValue}%`;
      handleRef.current.style.left = `${newValue}%`;
    }
  }, []);

  const handleRangeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = Number(e.target.value);
      setValue(newValue);
      moveSlider(newValue);
    },
    [moveSlider]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      let newValue = value;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        newValue = Math.max(0, value - 5);
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        newValue = Math.min(100, value + 5);
      } else if (e.key === "Home") {
        newValue = 0;
      } else if (e.key === "End") {
        newValue = 100;
      } else {
        return;
      }
      e.preventDefault();
      setValue(newValue);
      moveSlider(newValue);
      if (rangeRef.current) {
        rangeRef.current.value = String(newValue);
      }
    },
    [value, moveSlider]
  );

  const handlePointerDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    const handleGlobalPointerUp = () => setIsDragging(false);
    window.addEventListener("pointerup", handleGlobalPointerUp);
    return () => window.removeEventListener("pointerup", handleGlobalPointerUp);
  }, []);

  const handleSliderClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const slider = sliderRef.current;
      const range = rangeRef.current;
      if (!slider || !range) return;

      if (e.target !== handleRef.current) {
        const rect = slider.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percent = (x / rect.width) * 100;
        const newValue = Math.round(percent);
        setValue(newValue);
        range.value = String(newValue);
        moveSlider(newValue);
      }
    },
    [moveSlider]
  );

  return (
    <div
      ref={(node) => {
        containerRef.current = node;
        if (sliderRef.current !== node && node) {
          sliderRef.current = node;
        }
      }}
      className={cn(
        "comparison-slider h-full w-full rounded-2xl overflow-hidden shadow-soft slider-reveal",
        isVisible && "slider-reveal-visible",
        className
      )}
      onClick={handleSliderClick}
      role="img"
      aria-label={label}
      data-visible={isVisible}
    >
      <div className="comparison-item">
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 450px"
          priority
        />
        <span
          className={cn(
            "absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded text-xs font-bold tracking-wide transition-opacity duration-300",
            isDragging ? "opacity-100" : "opacity-80"
          )}
          aria-hidden="true"
        >
          SESUDAH
        </span>
      </div>

      <div ref={overlayRef} className="comparison-item comparison-overlay bg-surface">
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          className="object-cover filter grayscale brightness-110 contrast-75"
          sizes="(max-width: 768px) 100vw, 450px"
        />
        <span
          className={cn(
            "absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded text-xs font-bold tracking-wide transition-opacity duration-300",
            isDragging ? "opacity-100" : "opacity-80"
          )}
          aria-hidden="true"
        >
          SEBELUM
        </span>
      </div>

      <div
        ref={handleRef}
        className={cn(
          "comparison-handle flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-lg text-primary transition-transform duration-200",
          !prefersReducedMotion && "comparison-handle-animated",
          isDragging && "scale-110",
          "hover:scale-110 active:scale-105"
        )}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
          <polyline points="9 18 15 12 9 6" transform="translate(6, 0)" />
        </svg>
      </div>

      <input
        ref={rangeRef}
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={handleRangeChange}
        onKeyDown={handleKeyDown}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 focus-visible"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${value}% sebelum, ${100 - value}% sesudah`}
      />
    </div>
  );
}

export const ComparisonSlider = memo(ComparisonSliderComponent);
