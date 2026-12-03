import { useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { SIGNATURE_DISHES } from "@/data/royalData";

export function Signature() {
  const [activeIdx, setActiveIdx] = useState(0);
  const dish = SIGNATURE_DISHES[activeIdx];

  const prevDish = () =>
    setActiveIdx((prev) => (prev === 0 ? SIGNATURE_DISHES.length - 1 : prev - 1));
  const nextDish = () =>
    setActiveIdx((prev) => (prev === SIGNATURE_DISHES.length - 1 ? 0 : prev + 1));

  return (
    <section
      id="signature"
      className="relative py-24 sm:py-32 border-t border-[#D4AF37]/15 bg-[#0E0B08]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
              Atelier Spotlight
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Signature{" "}
              <span className="italic font-normal text-gold-gradient">Royal Creations</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prevDish}
              aria-label="Previous signature dish"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#14100C] text-[#F5EFE6] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="text-xs font-medium tracking-widest text-[#B8A99A]">
              0{activeIdx + 1} / 0{SIGNATURE_DISHES.length}
            </span>
            <button
              type="button"
              onClick={nextDish}
              aria-label="Next signature dish"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#14100C] text-[#F5EFE6] transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Showcase Panel */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#14100C] shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
          {/* Dish Image */}
          <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] bg-[#1C150E]">
            <img
              src={dish.imageUrl}
              alt={dish.title}
              className="h-full w-full object-cover transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907]/90 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#14100C]" />
            <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0B0907]/85 px-4 py-1.5 text-[11px] font-medium tracking-wider uppercase text-[#E7CC75] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              {dish.category}
            </div>
          </div>

          {/* Dish Details */}
          <div className="lg:col-span-6 flex flex-col justify-between p-7 sm:p-10">
            <div>
              <div className="flex items-start justify-between gap-4">
                <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37]">{dish.origin}</p>
                <span className="font-display text-2xl sm:text-3xl font-semibold text-[#F3DFA2]">
                  {dish.price}
                </span>
              </div>

              <h3 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-snug text-[#F5EFE6]">
                {dish.title}
              </h3>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#C4B7A8]">
                {dish.story}
              </p>

              <div className="mt-7">
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9E8F7F]">
                  Tasting Profile
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {dish.tastingNotes.map((note) => (
                    <span
                      key={note}
                      className="rounded-full border border-[#D4AF37]/30 bg-[#0B0907]/70 px-3.5 py-1.5 text-xs text-[#E7CC75]"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Thumbnail Selector Pills */}
            <div className="mt-9 flex flex-wrap gap-2 border-t border-[#D4AF37]/20 pt-6">
              {SIGNATURE_DISHES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs transition ${
                    idx === activeIdx
                      ? "bg-[#D4AF37] text-[#0B0907] font-semibold"
                      : "border border-[#D4AF37]/20 text-[#A89B8C] hover:border-[#D4AF37]/50 hover:text-[#F5EFE6]"
                  }`}
                >
                  {item.title.split(" ").slice(0, 3).join(" ")}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
