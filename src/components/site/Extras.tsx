import { useEffect, useState } from "react";
import { ArrowUp, CalendarCheck, Sparkles, BookOpen } from "lucide-react";

export function Loader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 750);
    const hideTimer = setTimeout(() => setVisible(false), 1250);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading The Royal Table"
      onClick={() => setVisible(false)}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0907] transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center text-center px-6">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#14100C] shadow-[0_0_40px_rgba(212,175,55,0.18)]">
          <svg
            viewBox="0 0 48 48"
            className="h-9 w-9 text-[#D4AF37]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <path d="M10 34h28M12 30l3-14 9 7 9-7 3 14H12Z" />
            <circle cx="24" cy="11" r="2.2" fill="currentColor" />
            <circle cx="13" cy="13" r="1.5" fill="currentColor" />
            <circle cx="35" cy="13" r="1.5" fill="currentColor" />
          </svg>
        </div>
        <p className="font-display text-2xl sm:text-3xl tracking-[0.26em] uppercase text-[#F5EFE6]">
          The Royal Table
        </p>
        <p className="mt-1.5 text-[11px] tracking-[0.35em] uppercase text-[#D4AF37]/80">
          Hyderabad · Est. Jubilee Hills
        </p>
        <div className="mt-6 h-[1px] w-48 overflow-hidden bg-[#2D2418]">
          <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-shimmer-line" />
        </div>
      </div>
    </div>
  );
}

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, input, select, textarea, [role='button']");
      setHovering(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      <div
        className={`fixed -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4AF37]/70 transition-[width,height,background-color] duration-200 ease-out ${
          hovering ? "h-11 w-11 bg-[#D4AF37]/10 border-[#D4AF37]" : "h-7 w-7"
        }`}
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
      <div
        className="fixed h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]"
        style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
      />
    </div>
  );
}

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#14100C]/90 text-[#D4AF37] backdrop-blur-md shadow-lg transition hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0907]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
      <div className="flex items-center gap-2">
        <a
          href="#menu"
          className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#14100C]/90 px-4 py-2.5 text-xs font-medium tracking-wider uppercase text-[#F5EFE6] backdrop-blur-md shadow-xl transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#D4AF37]" />
          3D Menu
        </a>
        <a
          href="#reservation"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C66B] to-[#C29729] px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#0B0907] shadow-[0_8px_28px_rgba(212,175,55,0.32)] transition hover:brightness-110"
        >
          <CalendarCheck className="h-3.5 w-3.5" />
          Reserve Table
          <Sparkles className="h-3 w-3 opacity-80" />
        </a>
      </div>
    </div>
  );
}
