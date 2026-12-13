"use client";

import { useLenis } from "lenis/react";

interface NavbarProps {
  onBookViewing: () => void;
}

const NAV_LINKS = [
  { label: "The Signet", href: "#signet-ring" },
  { label: "Temple Heritage", href: "#temple-heritage" },
  { label: "Reserve", href: "#reserve" },
] as const;

export function Navbar({ onBookViewing }: NavbarProps) {
  const lenis = useLenis();

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    if (lenis) {
      lenis.scrollTo(href, { duration: 1.4 });
      return;
    }
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 border-b border-[#D4AF37]/15 bg-black/40 backdrop-blur-md">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-10"
      >
        <a
          href="#signet-ring"
          onClick={(e) => handleAnchorClick(e, "#signet-ring")}
          className="font-serif text-xl font-normal tracking-[0.32em] text-[#D4AF37] transition-colors hover:text-[#F5E6B3] sm:text-2xl"
        >
          SUVARNA
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
              className="text-xs font-medium uppercase tracking-[0.22em] text-[#F5E6B3]/75 transition-colors hover:text-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={onBookViewing}
          className="cursor-pointer border border-[#D4AF37]/50 bg-[#0A0A0A]/60 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5E6B3] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:text-[#F5E6B3] sm:px-5 sm:py-2.5"
        >
          Book Viewing
        </button>
      </nav>
    </header>
  );
}
