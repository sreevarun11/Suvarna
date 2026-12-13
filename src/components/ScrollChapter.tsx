"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ChapterSpecItem {
  label: string;
  value: string;
}

export interface ScrollChapterProps {
  id: string;
  heightClassName: string;
  images: HTMLImageElement[];
  isReady: boolean;
  /** 0% - 20% overlay */
  introEyebrow?: string;
  introTitle: string;
  introSubtitle: string;
  uppercaseSubtitle?: boolean;
  showScrollCue?: boolean;
  /** 35% - 62% left callout */
  calloutEyebrow?: string;
  calloutTitle: string;
  calloutBody: string;
  /** 72% - 95% right glass spec card */
  specTitle: string;
  specs: ChapterSpecItem[];
  children?: ReactNode;
}

export function ScrollChapter({
  id,
  heightClassName,
  images,
  isReady,
  introEyebrow,
  introTitle,
  introSubtitle,
  uppercaseSubtitle = false,
  showScrollCue = false,
  calloutEyebrow,
  calloutTitle,
  calloutBody,
  specTitle,
  specs,
}: ScrollChapterProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageIntroRef = useRef<HTMLDivElement>(null);
  const stageCalloutRef = useRef<HTMLDivElement>(null);
  const stageSpecRef = useRef<HTMLDivElement>(null);
  const currentFrameRef = useRef(0);

  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      const img = images[frameIndex];
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      const targetWidth = Math.floor(width * dpr);
      const targetHeight = Math.floor(height * dpr);

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      // Responsive object-cover scaling
      const scale = Math.max(
        width / img.naturalWidth,
        height / img.naturalHeight,
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const dx = (width - drawW) / 2;
      const dy = (height - drawH) / 2;

      ctx.drawImage(img, dx, dy, drawW, drawH);
      currentFrameRef.current = frameIndex;
    },
    [images],
  );

  // Paint initial frame and handle viewport resizes cleanly
  useEffect(() => {
    if (!isReady || images.length === 0) return;

    drawFrame(currentFrameRef.current);

    const handleResize = () => {
      drawFrame(currentFrameRef.current);
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isReady, images.length, drawFrame]);

  useGSAP(
    () => {
      if (!isReady || !trackRef.current || images.length === 0) return;

      const playhead = { frame: 0 };
      let lastDrawn = -1;

      // Initialize overlay starting states
      gsap.set(stageIntroRef.current, { opacity: 1, y: 0 });
      gsap.set(stageCalloutRef.current, { opacity: 0, y: 28 });
      gsap.set(stageSpecRef.current, { opacity: 0, y: 28 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: trackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      });

      // Scrub image sequence across 0% -> 100% (normalized 0 -> 100 timeline)
      tl.to(
        playhead,
        {
          frame: images.length - 1,
          duration: 100,
          ease: "none",
          onUpdate: () => {
            const idx = Math.min(
              images.length - 1,
              Math.max(0, Math.round(playhead.frame)),
            );
            if (idx !== lastDrawn) {
              lastDrawn = idx;
              drawFrame(idx);
            }
          },
        },
        0,
      );

      // 0%–20%: Intro title holds cleanly then fades out
      tl.to(
        stageIntroRef.current,
        {
          opacity: 0,
          y: -26,
          duration: 7,
          ease: "power2.in",
        },
        14,
      );

      // 35%–62%: Left editorial callout
      tl.to(
        stageCalloutRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 6,
          ease: "power2.out",
        },
        33,
      ).to(
        stageCalloutRef.current,
        {
          opacity: 0,
          y: -22,
          duration: 6,
          ease: "power2.in",
        },
        57,
      );

      // 72%–95%: Right glass spec card
      tl.to(
        stageSpecRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 6,
          ease: "power2.out",
        },
        70,
      ).to(
        stageSpecRef.current,
        {
          opacity: 0,
          y: -18,
          duration: 5,
          ease: "power2.in",
        },
        92,
      );
    },
    { scope: trackRef, dependencies: [isReady, images.length, drawFrame] },
  );

  return (
    <section
      id={id}
      ref={trackRef}
      className={`relative w-full bg-black ${heightClassName}`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-label={introTitle}
        />

        {/* Radial & vertical edge vignette so canvas never shows rectangular bounds */}
        <div
          aria-hidden="true"
          className="canvas-vignette pointer-events-none absolute inset-0"
        />

        {/* Subtle editorial scrim for legible typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/45"
        />

        {/* Overlay container */}
        <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-6 sm:px-10">
          {/* 0%–20%: Chapter Hero Overlay */}
          <div
            ref={stageIntroRef}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            {introEyebrow && (
              <span className="mb-4 text-[11px] font-medium uppercase tracking-[0.38em] text-[#D4AF37]">
                {introEyebrow}
              </span>
            )}
            <h2 className="font-serif text-4xl font-light tracking-[0.2em] text-[#F5E6B3] sm:text-7xl md:text-8xl">
              {introTitle}
            </h2>
            <p
              className={
                uppercaseSubtitle
                  ? "mt-5 max-w-xl text-xs font-normal uppercase tracking-[0.32em] text-[#D4AF37]/90 sm:text-sm"
                  : "mt-5 max-w-xl font-serif text-lg italic tracking-wide text-[#F5E6B3]/85 sm:text-2xl"
              }
            >
              {introSubtitle}
            </p>

            {showScrollCue && (
              <div className="mt-12 flex flex-col items-center gap-3 text-[#D4AF37]/80">
                <span className="text-[10px] uppercase tracking-[0.34em] text-[#F5E6B3]/65">
                  Scroll to Unveil
                </span>
                <div className="flex flex-col items-center">
                  <span className="h-8 w-[1px] bg-gradient-to-b from-[#D4AF37] to-transparent" />
                  <ChevronDown className="mt-1 h-4 w-4 animate-bounce text-[#D4AF37]" />
                </div>
              </div>
            )}
          </div>

          {/* 35%–62%: Left Editorial Callout */}
          <div
            ref={stageCalloutRef}
            className="absolute bottom-14 left-6 max-w-md sm:bottom-auto sm:top-1/2 sm:left-10 sm:-translate-y-1/2"
          >
            <div className="luxury-card p-6 sm:p-8">
              {calloutEyebrow && (
                <span className="mb-2 block text-[10px] font-medium uppercase tracking-[0.32em] text-[#D4AF37]">
                  {calloutEyebrow}
                </span>
              )}
              <div className="mb-4 h-[1px] w-10 bg-[#D4AF37]/70" />
              <h3 className="font-serif text-2xl font-normal tracking-[0.12em] text-[#F5E6B3] sm:text-3xl">
                {calloutTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F5E6B3]/80 sm:text-base">
                {calloutBody}
              </p>
            </div>
          </div>

          {/* 72%–95%: Right Glass Spec Card */}
          <div
            ref={stageSpecRef}
            className="absolute right-6 bottom-14 w-[calc(100%-3rem)] max-w-sm sm:right-10 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
          >
            <div className="luxury-card p-6 sm:p-8">
              <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#D4AF37]">
                {specTitle}
              </span>
              <dl className="mt-5 space-y-4">
                {specs.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-baseline justify-between gap-4 border-b border-[#D4AF37]/15 pb-3 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[11px] uppercase tracking-[0.22em] text-[#F5E6B3]/60">
                      {item.label}
                    </dt>
                    <dd className="text-right font-serif text-lg tracking-wide text-[#F5E6B3]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
