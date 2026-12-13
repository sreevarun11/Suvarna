"use client";

import { useEffect, useState } from "react";

interface LuxuryPreloaderProps {
  progress: number;
  isComplete: boolean;
}

export function LuxuryPreloader({
  progress,
  isComplete,
}: LuxuryPreloaderProps) {
  const [shouldUnmount, setShouldUnmount] = useState(false);

  useEffect(() => {
    if (!isComplete) return;
    const timer = window.setTimeout(() => {
      setShouldUnmount(true);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isComplete]);

  if (shouldUnmount) return null;

  return (
    <div
      aria-hidden={isComplete}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-black px-6 transition-opacity duration-700 ease-out ${
        isComplete ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex w-full max-w-xs flex-col items-center text-center">
        <span className="mb-3 text-[10px] font-medium uppercase tracking-[0.42em] text-[#D4AF37]/70">
          Atelier Haute Joaillerie
        </span>

        <h1 className="font-serif text-4xl font-light tracking-[0.36em] text-[#D4AF37] sm:text-5xl">
          SUVARNA
        </h1>

        <div className="mt-8 w-full">
          <div className="h-[1px] w-full overflow-hidden bg-[#D4AF37]/20">
            <div
              className="h-full bg-gradient-to-r from-[#D4AF37] via-[#F5E6B3] to-[#D4AF37] transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.26em] text-[#F5E6B3]/70">
            <span>Preparing Showcase</span>
            <span className="tabular-nums text-[#D4AF37]">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
