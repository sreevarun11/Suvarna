export type JewelryPieceId = "ring" | "necklace";

export interface JewelryPieceConfig {
  id: JewelryPieceId;
  title: string;
  subtitle: string;
  specsSummary: string;
  sizeLabel: string;
  sizeOptions: readonly string[];
}

export const JEWELRY_PIECES: Record<JewelryPieceId, JewelryPieceConfig> = {
  ring: {
    id: "ring",
    title: "22K Signet Ring",
    subtitle: "Solid 916 Hallmarked Gold • 14.2g",
    specsSummary: "Hand-filed architectural bevels in mirror & satin finish.",
    sizeLabel: "Ring Size",
    sizeOptions: [
      "IN 14 (US 7)",
      "IN 16 (US 8)",
      "IN 18 (US 9)",
      "IN 20 (US 10)",
      "IN 22 (US 11)",
      "Bespoke Sizing",
    ],
  },
  necklace: {
    id: "necklace",
    title: "Royal Temple Necklace",
    subtitle: "22K Antique Gold • BIS Hallmarked",
    specsSummary:
      "Hand-carved Nakshi medallions with Kemp rubies, seed pearls & ghungroo drops.",
    sizeLabel: "Necklace Fit",
    sizeOptions: [
      '16" Collar Fit',
      '18" Princess Fit',
      '20" Matinee Fit',
      "Adjustable Silk Dori",
    ],
  },
};

export const SALON_LOCATIONS = [
  "Bengaluru — Lavelle Road Atelier",
  "Mumbai — Kala Ghoda Salon",
  "Hyderabad — Jubilee Hills Lounge",
  "Private Virtual Consultation",
] as const;
