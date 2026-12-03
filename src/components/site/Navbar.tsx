import { useEffect, useState } from "react";
import { Menu, X, Calendar } from "lucide-react";

const NAV_LINKS = [
  { label: "Heritage", href: "#about" },
  { label: "3D Menu", href: "#menu" },
  { label: "Offers", href: "#offers" },
  { label: "Signature", href: "#signature" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#D4AF37]/20 bg-[#0B0907]/90 py-3 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
          : "bg-gradient-to-b from-[#0B0907]/90 via-[#0B0907]/50 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Crest */}
        <a href="#" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#14100C] transition group-hover:border-[#D4AF37]">
            <svg
              viewBox="0 0 48 48"
              className="h-5 w-5 text-[#D4AF37]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M10 34h28M12 30l3-14 9 7 9-7 3 14H12Z" />
              <circle cx="24" cy="11" r="2" fill="currentColor" />
            </svg>
          </div>
          <div>
            <span className="block font-display text-lg sm:text-xl font-semibold tracking-[0.16em] uppercase text-[#F5EFE6]">
              The Royal Table
            </span>
            <span className="block text-[10px] tracking-[0.28em] uppercase text-[#D4AF37]/85">
              Jubilee Hills · Hyderabad
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs font-medium tracking-[0.18em] uppercase text-[#D8CEC0] transition hover:text-[#D4AF37] after:absolute after:-bottom-1 after:left-0 after:h-[1px] after:w-0 after:bg-[#D4AF37] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="#reservation"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/10 px-5 py-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#F3DFA2] transition hover:bg-[#D4AF37] hover:text-[#0B0907]"
          >
            <Calendar className="h-3.5 w-3.5" />
            Book a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#14100C] text-[#F5EFE6] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D4AF37]/20 bg-[#0F0C09]/98 px-6 py-6 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#2D2418]/70 pb-3 text-sm tracking-[0.2em] uppercase text-[#E9DFD1] hover:text-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#C29729] px-5 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#0B0907]"
            >
              <Calendar className="h-4 w-4" />
              Reserve Candlelit Table
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
