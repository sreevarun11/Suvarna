"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { JEWELRY_PIECES, type JewelryPieceId } from "@/lib/catalog";

interface ReservationFooterProps {
  selectedPiece: JewelryPieceId;
  selectedSize: string;
  onSelectPiece: (piece: JewelryPieceId) => void;
  onSelectSize: (size: string) => void;
  onOpenModal: () => void;
}

export function ReservationFooter({
  selectedPiece,
  selectedSize,
  onSelectPiece,
  onSelectSize,
  onOpenModal,
}: ReservationFooterProps) {
  const activePiece = JEWELRY_PIECES[selectedPiece];

  return (
    <footer
      id="reserve"
      className="relative border-t border-[#D4AF37]/20 bg-black px-6 pt-24 pb-16 sm:px-10 sm:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.36em] text-[#D4AF37]">
            <Sparkles className="h-3.5 w-3.5" />
            Private Atelier Concierge
          </span>
          <h2 className="mt-4 font-serif text-4xl font-light tracking-[0.12em] text-[#F5E6B3] sm:text-5xl">
            Reserve Your Private Viewing
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#F5E6B3]/70">
            Select your preferred creation and sizing below to schedule an
            intimate viewing with our master goldsmiths.
          </p>
        </div>

        {/* Piece Selection */}
        <div className="grid gap-6 md:grid-cols-2">
          {(Object.keys(JEWELRY_PIECES) as JewelryPieceId[]).map((pieceId) => {
            const piece = JEWELRY_PIECES[pieceId];
            const isSelected = selectedPiece === pieceId;

            return (
              <button
                key={piece.id}
                type="button"
                onClick={() => onSelectPiece(piece.id)}
                className={`cursor-pointer border p-7 text-left transition-all duration-300 ${
                  isSelected
                    ? "border-[#D4AF37] bg-[#0A0A0A] shadow-[0_0_40px_rgba(212,175,55,0.08)]"
                    : "border-[#D4AF37]/20 bg-[#0A0A0A]/50 hover:border-[#D4AF37]/45"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#D4AF37]">
                      {piece.subtitle}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-normal tracking-wide text-[#F5E6B3] sm:text-3xl">
                      {piece.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? "border-[#D4AF37] bg-[#D4AF37]/20"
                        : "border-[#D4AF37]/30"
                    }`}
                  >
                    {isSelected && (
                      <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                    )}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#F5E6B3]/70">
                  {piece.specsSummary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Dynamic Ring Size / Necklace Fit Selector + CTA */}
        <div className="mt-8 border border-[#D4AF37]/20 bg-[#0A0A0A] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="flex-1">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#D4AF37]">
                  Select {activePiece.sizeLabel}
                </span>
                <span className="text-xs text-[#F5E6B3]/55">
                  {activePiece.title}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {activePiece.sizeOptions.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onSelectSize(size)}
                      className={`cursor-pointer border px-4 py-2.5 text-xs tracking-[0.14em] transition-all duration-200 ${
                        active
                          ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F5E6B3]"
                          : "border-[#D4AF37]/20 bg-black/60 text-[#F5E6B3]/70 hover:border-[#D4AF37]/50 hover:text-[#F5E6B3]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex cursor-pointer items-center justify-center gap-3 border border-[#D4AF37] bg-[#D4AF37] px-8 py-4 text-xs font-semibold uppercase tracking-[0.26em] text-black transition-all duration-300 hover:bg-[#F5E6B3] hover:border-[#F5E6B3] lg:shrink-0"
            >
              Book Private Viewing
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Editorial Footer Base */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#D4AF37]/15 pt-8 text-center text-[11px] uppercase tracking-[0.24em] text-[#F5E6B3]/45 sm:flex-row sm:text-left">
          <span className="font-serif text-sm tracking-[0.32em] text-[#D4AF37]/80">
            SUVARNA
          </span>
          <span>BIS 916 Hallmarked • Crafted in India</span>
          <span>© 2026 Suvarna Fine Jewellery</span>
        </div>
      </div>
    </footer>
  );
}
