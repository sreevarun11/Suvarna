import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SUVARNA | Pure 22K Gold & Royal Temple Heritage",
  description:
    "Bespoke 22K BIS hallmarked fine jewelry. Discover the 22K Signet Ring and the Royal Temple Necklace in an interactive cinematic showcase.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-black text-[#F5E6B3] font-sans selection:bg-[#D4AF37]/30 selection:text-[#F5E6B3] overflow-x-clip">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
