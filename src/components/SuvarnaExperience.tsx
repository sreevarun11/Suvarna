"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JEWELRY_PIECES, type JewelryPieceId } from "@/lib/catalog";
import { LuxuryPreloader } from "@/components/LuxuryPreloader";
import { Navbar } from "@/components/Navbar";
import { ScrollChapter } from "@/components/ScrollChapter";
import { ReservationFooter } from "@/components/ReservationFooter";
import { ReservationModal } from "@/components/ReservationModal";

interface SuvarnaExperienceProps {
  ringUrls: string[];
  necklaceUrls: string[];
}

function preloadImageGroup(
  urls: string[],
  onSingleComplete: () => void,
): Promise<HTMLImageElement[]> {
  return Promise.all(
    urls.map(
      (url) =>
        new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          let settled = false;

          const finish = () => {
            if (settled) return;
            settled = true;
            onSingleComplete();
            resolve(img);
          };

          img.onload = finish;
          img.onerror = finish;
          img.src = url;
        }),
    ),
  );
}

export function SuvarnaExperience({
  ringUrls,
  necklaceUrls,
}: SuvarnaExperienceProps) {
  const lenis = useLenis();

  const totalFrames = ringUrls.length + necklaceUrls.length;
  const [progress, setProgress] = useState(totalFrames === 0 ? 100 : 0);
  const [isLoaded, setIsLoaded] = useState(totalFrames === 0);
  const [ringImages, setRingImages] = useState<HTMLImageElement[]>([]);
  const [necklaceImages, setNecklaceImages] = useState<HTMLImageElement[]>([]);

  const [selectedPiece, setSelectedPiece] = useState<JewelryPieceId>("ring");
  const [selectedSize, setSelectedSize] = useState<string>(
    JEWELRY_PIECES.ring.sizeOptions[2],
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectPiece = (piece: JewelryPieceId) => {
    setSelectedPiece(piece);
    setSelectedSize(JEWELRY_PIECES[piece].sizeOptions[0]);
  };

  // Preload all 124 frames into memory before fading out the preloader
  useEffect(() => {
    let cancelled = false;
    if (totalFrames === 0) return;

    let completed = 0;
    const handleStep = () => {
      if (cancelled) return;
      completed += 1;
      setProgress(Math.round((completed / totalFrames) * 100));
    };

    Promise.all([
      preloadImageGroup(ringUrls, handleStep),
      preloadImageGroup(necklaceUrls, handleStep),
    ]).then(([loadedRing, loadedNecklace]) => {
      if (cancelled) return;
      setRingImages(loadedRing);
      setNecklaceImages(loadedNecklace);
      setProgress(100);

      window.setTimeout(() => {
        if (cancelled) return;
        setIsLoaded(true);
        ScrollTrigger.refresh();
      }, 220);
    });

    return () => {
      cancelled = true;
    };
  }, [ringUrls, necklaceUrls, totalFrames]);

  // Keep Lenis paused while the preloader is active
  useEffect(() => {
    if (!lenis) return;
    if (!isLoaded) {
      lenis.stop();
    } else if (!isModalOpen) {
      lenis.start();
    }
  }, [lenis, isLoaded, isModalOpen]);

  return (
    <div className="min-h-screen bg-black text-[#F5E6B3]">
      <LuxuryPreloader progress={progress} isComplete={isLoaded} />

      <Navbar onBookViewing={() => setIsModalOpen(true)} />

      <main>
        {/* Chapter 1 — The 22K Signet Ring (~400vh) */}
        <ScrollChapter
          id="signet-ring"
          heightClassName="h-[400vh]"
          images={ringImages}
          isReady={isLoaded}
          introEyebrow="Chapter I • The Signet"
          introTitle="SUVARNA"
          introSubtitle="PURE 22K. TIMELESS FORM."
          uppercaseSubtitle
          showScrollCue
          calloutEyebrow="Craftsmanship"
          calloutTitle="ARCHITECTURAL PRECISION"
          calloutBody="Hand-filed bevels cast in solid 916 hallmarked gold."
          specTitle="Signet Specifications"
          specs={[
            { label: "Purity", value: "22K (916)" },
            { label: "Weight", value: "14.2g" },
            { label: "Finish", value: "Mirror & Satin" },
          ]}
        />

        {/* Chapter Transition Divider */}
        <section
          aria-label="Chapter Transition"
          className="relative flex min-h-[48vh] w-full flex-col items-center justify-center border-y border-[#D4AF37]/15 bg-black px-6 py-24 text-center"
        >
          <span className="mb-6 h-12 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/70 to-transparent" />
          <p className="max-w-3xl font-serif text-2xl font-light italic tracking-[0.18em] text-[#F5E6B3] sm:text-4xl">
            FROM MODERN FORM TO ROYAL HERITAGE.
          </p>
          <span className="mt-6 h-12 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/70 to-transparent" />
        </section>

        {/* Chapter 2 — The Royal Temple Necklace (~450vh) */}
        <ScrollChapter
          id="temple-heritage"
          heightClassName="h-[450vh]"
          images={necklaceImages}
          isReady={isLoaded}
          introEyebrow="Chapter II • Heritage Archive"
          introTitle="THE TEMPLE HEIRLOOM"
          introSubtitle="Centuries of South Indian artistry, sculpted in antique 22K gold."
          calloutEyebrow="Artisan Detailing"
          calloutTitle="KEMP RUBIES & SEED PEARLS"
          calloutBody="Deep crimson Kemp stonework framed with micro pearls and hand-carved temple medallions."
          specTitle="Heirloom Specifications"
          specs={[
            { label: "Purity", value: "22K Antique Gold" },
            { label: "Craft", value: "Nakshi & Ghungroo Drops" },
            { label: "Certification", value: "BIS Hallmarked" },
          ]}
        />
      </main>

      <ReservationFooter
        selectedPiece={selectedPiece}
        selectedSize={selectedSize}
        onSelectPiece={handleSelectPiece}
        onSelectSize={setSelectedSize}
        onOpenModal={() => setIsModalOpen(true)}
      />

      <ReservationModal
        isOpen={isModalOpen}
        selectedPiece={selectedPiece}
        selectedSize={selectedSize}
        onSelectPiece={handleSelectPiece}
        onSelectSize={setSelectedSize}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
