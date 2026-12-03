import { BookOpen, CalendarCheck, MapPin, Sparkles, Clock, Award } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Atmospheric fine-dining background with graceful fallback */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
          alt="Candlelit luxury dining hall at The Royal Table"
          className="h-full w-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0907] via-[#0B0907]/75 to-[#0B0907]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 50% 42%, rgba(212,175,55,0.16) 0%, rgba(11,9,7,0) 70%)",
          }}
        />
      </div>

      {/* Ornamental outer frame lines */}
      <div className="pointer-events-none absolute inset-6 sm:inset-10 z-10 border border-[#D4AF37]/15 hidden md:block" />

      <div className="relative z-20 mx-auto max-w-5xl px-5 sm:px-8 text-center">
        {/* Location Eyebrow */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#14100C]/85 px-4 py-1.5 text-[11px] font-medium tracking-[0.26em] uppercase text-[#E7CC75] backdrop-blur-md">
          <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
          Road No. 45 · Jubilee Hills · Hyderabad
        </div>

        {/* Display Headline */}
        <h1 className="mt-7 font-display text-5xl sm:text-7xl lg:text-[5.25rem] font-semibold leading-[1.03] tracking-tight text-[#F5EFE6]">
          An Experience{" "}
          <span className="block italic font-normal text-gold-gradient mt-1">
            Beyond Taste
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#C8BCAE]">
          Where <span className="text-[#F5EFE6] font-medium">Royal Indian Heritage</span> meets{" "}
          <span className="text-[#F5EFE6] font-medium">European Culinary Craft</span>. Open our
          gold-embossed 3D menu book, explore tonight&apos;s tasting privileges, and claim your
          candlelit table in Hyderabad.
        </p>

        {/* Primary CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8C96F] to-[#C29729] px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase text-[#0B0907] shadow-[0_12px_36px_rgba(212,175,55,0.28)] transition hover:scale-[1.02] hover:brightness-105"
          >
            <BookOpen className="h-4 w-4 transition-transform group-hover:-rotate-6" />
            Open 3D Menu Book
          </a>
          <a
            href="#reservation"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full border border-[#D4AF37]/45 bg-[#14100C]/75 px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-[#F5EFE6] backdrop-blur-md transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
          >
            <CalendarCheck className="h-4 w-4 text-[#D4AF37]" />
            Reserve Candlelit Table
          </a>
        </div>

        {/* Curated Highlights Strip */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#D4AF37]/20 pt-8 text-left">
          <div className="flex items-start gap-3.5 rounded-2xl border border-[#D4AF37]/15 bg-[#14100C]/65 p-4 backdrop-blur-sm">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5EFE6]">
                Times Food Award Winner
              </p>
              <p className="mt-1 text-xs text-[#A89B8C]">
                Best Luxury Fusion Dining · Hyderabad
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-[#D4AF37]/15 bg-[#14100C]/65 p-4 backdrop-blur-sm">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5EFE6]">
                7-Course Tasting Atelier
              </p>
              <p className="mt-1 text-xs text-[#A89B8C]">
                24K Gold Haleem · Parda Dum Biryani
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3.5 rounded-2xl border border-[#D4AF37]/15 bg-[#14100C]/65 p-4 backdrop-blur-sm">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#F5EFE6]">
                Lunch &amp; Candlelit Dinner
              </p>
              <p className="mt-1 text-xs text-[#A89B8C]">
                12:30 PM – 3:30 PM · 7:00 PM – 11:45 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
