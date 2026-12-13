"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLenis } from "lenis/react";
import { CheckCircle2, X } from "lucide-react";
import {
  JEWELRY_PIECES,
  SALON_LOCATIONS,
  type JewelryPieceId,
} from "@/lib/catalog";

interface ReservationModalProps {
  isOpen: boolean;
  selectedPiece: JewelryPieceId;
  selectedSize: string;
  onSelectPiece: (piece: JewelryPieceId) => void;
  onSelectSize: (size: string) => void;
  onClose: () => void;
}

interface BookingConfirmation {
  reference: string;
  pieceTitle: string;
  sizeLabel: string;
  sizeValue: string;
  salon: string;
  date: string;
  guestName: string;
}

export function ReservationModal({
  isOpen,
  selectedPiece,
  selectedSize,
  onSelectPiece,
  onSelectSize,
  onClose,
}: ReservationModalProps) {
  const lenis = useLenis();
  const activePiece = JEWELRY_PIECES[selectedPiece];

  const [salon, setSalon] = useState<string>(SALON_LOCATIONS[0]);
  const [date, setDate] = useState("");
  const [guestName, setGuestName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(
    null,
  );

  // Pause Lenis background scroll & support Escape close when modal is open
  useEffect(() => {
    if (!isOpen) return;

    lenis?.stop();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      lenis?.start();
    };
  }, [isOpen, lenis, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmation({
      reference: `SUV-916-${randomCode}`,
      pieceTitle: activePiece.title,
      sizeLabel: activePiece.sizeLabel,
      sizeValue: selectedSize,
      salon,
      date: date || "Concierge to confirm",
      guestName: guestName.trim(),
    });
  };

  const handleClose = () => {
    setConfirmation(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-md"
      onClick={handleClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto border border-[#D4AF37]/30 bg-[#0A0A0A] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.9)] sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close reservation modal"
          className="absolute top-5 right-5 cursor-pointer border border-[#D4AF37]/20 p-2 text-[#F5E6B3]/70 transition-colors hover:border-[#D4AF37] hover:text-[#F5E6B3]"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmation ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-11 w-11 text-[#D4AF37]" />
            <span className="mt-5 block text-[10px] font-medium uppercase tracking-[0.34em] text-[#D4AF37]">
              Reservation Confirmed
            </span>
            <h3
              id="reservation-modal-title"
              className="mt-3 font-serif text-3xl font-light tracking-[0.08em] text-[#F5E6B3] sm:text-4xl"
            >
              We Await Your Arrival
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#F5E6B3]/75">
              Thank you,{" "}
              <span className="text-[#F5E6B3]">{confirmation.guestName}</span>.
              Our senior concierge will reach out shortly to finalize your
              private presentation.
            </p>

            <dl className="mt-8 space-y-3 border border-[#D4AF37]/20 bg-black/70 p-6 text-left">
              <div className="flex justify-between gap-4 border-b border-[#D4AF37]/15 pb-2.5">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F5E6B3]/55">
                  Reference
                </dt>
                <dd className="font-mono text-xs tracking-wider text-[#D4AF37]">
                  {confirmation.reference}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#D4AF37]/15 pb-2.5">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F5E6B3]/55">
                  Creation
                </dt>
                <dd className="text-sm text-[#F5E6B3]">
                  {confirmation.pieceTitle}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#D4AF37]/15 pb-2.5">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F5E6B3]/55">
                  {confirmation.sizeLabel}
                </dt>
                <dd className="text-sm text-[#F5E6B3]">
                  {confirmation.sizeValue}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#D4AF37]/15 pb-2.5">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F5E6B3]/55">
                  Atelier
                </dt>
                <dd className="text-right text-sm text-[#F5E6B3]">
                  {confirmation.salon}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#F5E6B3]/55">
                  Preferred Date
                </dt>
                <dd className="text-sm text-[#F5E6B3]">{confirmation.date}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleClose}
              className="mt-8 w-full cursor-pointer border border-[#D4AF37] bg-[#D4AF37] py-3.5 text-xs font-semibold uppercase tracking-[0.26em] text-black transition-colors hover:bg-[#F5E6B3]"
            >
              Return to Showcase
            </button>
          </div>
        ) : (
          <div>
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#D4AF37]">
              Bespoke Appointment
            </span>
            <h3
              id="reservation-modal-title"
              className="mt-2 font-serif text-3xl font-light tracking-[0.08em] text-[#F5E6B3]"
            >
              Book Private Viewing
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#F5E6B3]/65">
              Experience 22K craftsmanship in complete privacy with our master
              goldsmiths.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Piece Switcher */}
              <div>
                <label className="mb-2 block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]">
                  Selected Creation
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(JEWELRY_PIECES) as JewelryPieceId[]).map(
                    (pieceId) => {
                      const piece = JEWELRY_PIECES[pieceId];
                      const active = selectedPiece === pieceId;
                      return (
                        <button
                          key={pieceId}
                          type="button"
                          onClick={() => onSelectPiece(pieceId)}
                          className={`cursor-pointer border px-3 py-2.5 text-left text-xs transition-colors ${
                            active
                              ? "border-[#D4AF37] bg-[#D4AF37]/12 text-[#F5E6B3]"
                              : "border-[#D4AF37]/20 bg-black text-[#F5E6B3]/65 hover:border-[#D4AF37]/45"
                          }`}
                        >
                          {piece.title}
                        </button>
                      );
                    },
                  )}
                </div>
              </div>

              {/* Size & Date */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-size"
                    className="mb-2 block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]"
                  >
                    {activePiece.sizeLabel}
                  </label>
                  <select
                    id="modal-size"
                    value={selectedSize}
                    onChange={(e) => onSelectSize(e.target.value)}
                    className="w-full border border-[#D4AF37]/25 bg-black px-3.5 py-2.5 text-xs text-[#F5E6B3] outline-none focus:border-[#D4AF37]"
                  >
                    {activePiece.sizeOptions.map((size) => (
                      <option key={size} value={size} className="bg-[#0A0A0A]">
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-date"
                    className="mb-2 block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="modal-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-[#D4AF37]/25 bg-black px-3.5 py-2.5 text-xs text-[#F5E6B3] outline-none [color-scheme:dark] focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Salon */}
              <div>
                <label
                  htmlFor="modal-salon"
                  className="mb-2 block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]"
                >
                  Preferred Atelier
                </label>
                <select
                  id="modal-salon"
                  value={salon}
                  onChange={(e) => setSalon(e.target.value)}
                  className="w-full border border-[#D4AF37]/25 bg-black px-3.5 py-2.5 text-xs text-[#F5E6B3] outline-none focus:border-[#D4AF37]"
                >
                  {SALON_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc} className="bg-[#0A0A0A]">
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              {/* Guest Info */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="mb-2 block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    placeholder="Ananya Rao"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full border border-[#D4AF37]/25 bg-black px-3.5 py-2.5 text-xs text-[#F5E6B3] placeholder:text-[#F5E6B3]/30 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-contact"
                    className="mb-2 block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]"
                  >
                    Email or Phone
                  </label>
                  <input
                    id="modal-contact"
                    type="text"
                    required
                    placeholder="concierge@suvarna.in"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full border border-[#D4AF37]/25 bg-black px-3.5 py-2.5 text-xs text-[#F5E6B3] placeholder:text-[#F5E6B3]/30 outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Optional Bespoke Notes */}
              <div>
                <label
                  htmlFor="modal-notes"
                  className="mb-2 block text-[10px] font-medium uppercase tracking-[0.26em] text-[#D4AF37]"
                >
                  Bespoke Notes (Optional)
                </label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  placeholder="Engraving preferences, heirloom styling requests..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full resize-none border border-[#D4AF37]/25 bg-black px-3.5 py-2.5 text-xs text-[#F5E6B3] placeholder:text-[#F5E6B3]/30 outline-none focus:border-[#D4AF37]"
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer border border-[#D4AF37] bg-[#D4AF37] py-3.5 text-xs font-semibold uppercase tracking-[0.26em] text-black transition-colors hover:bg-[#F5E6B3]"
              >
                Confirm Private Viewing
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
