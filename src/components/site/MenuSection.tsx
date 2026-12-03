import { useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Wine,
  Heart,
  LockOpen,
} from "lucide-react";
import { MENU_SPREADS, type MenuItem } from "@/data/royalData";

export function MenuSection() {
  const [isBookOpen, setIsBookOpen] = useState(true);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [dietaryFilter, setDietaryFilter] = useState<"all" | "veg" | "non-veg">("all");
  const [wishlist, setWishlist] = useState<string[]>(["galouti-mille", "kacchi-biryani"]);
  const [isFlipping, setIsFlipping] = useState(false);

  const currentSpread = MENU_SPREADS[chapterIndex];

  const handleTurnPage = (nextIndex: number) => {
    if (nextIndex < 0 || nextIndex >= MENU_SPREADS.length || nextIndex === chapterIndex) return;
    setIsFlipping(true);
    setTimeout(() => {
      setChapterIndex(nextIndex);
      setIsFlipping(false);
    }, 220);
  };

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const filterItems = (items: MenuItem[]) => {
    if (dietaryFilter === "all") return items;
    return items.filter((item) => item.dietary === dietaryFilter);
  };

  const renderDishRow = (item: MenuItem) => {
    const saved = wishlist.includes(item.id);
    return (
      <div
        key={item.id}
        className="group rounded-xl border border-[#D4AF37]/15 bg-[#120E0A]/90 p-4 transition hover:border-[#D4AF37]/45"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {/* Veg / Non-Veg indicator */}
            <span
              title={item.dietary === "veg" ? "Vegetarian" : "Non-Vegetarian"}
              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
                item.dietary === "veg" ? "border-emerald-500/80" : "border-rose-500/80"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  item.dietary === "veg" ? "bg-emerald-400" : "bg-rose-400"
                }`}
              />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-display text-xl font-semibold text-[#F5EFE6] group-hover:text-[#F3DFA2] transition">
                  {item.name}
                </h4>
                {item.tag && (
                  <span className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-2 py-0.5 text-[10px] font-medium tracking-wider uppercase text-[#E7CC75]">
                    {item.tag}
                  </span>
                )}
              </div>
              <p className="text-[11px] tracking-wider uppercase text-[#9E8F7F]">
                {item.subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-display text-lg font-semibold text-[#D4AF37]">
              ₹{item.price.toLocaleString("en-IN")}
            </span>
            <button
              type="button"
              onClick={() => toggleWishlist(item.id)}
              aria-label={saved ? `Remove ${item.name} from tasting list` : `Save ${item.name} to tasting list`}
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition ${
                saved
                  ? "border-[#D4AF37] bg-[#D4AF37]/20 text-[#D4AF37]"
                  : "border-[#D4AF37]/25 text-[#8D7F70] hover:text-[#D4AF37]"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-[#BEB1A2]">{item.description}</p>
        <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[#D4AF37]/85">
          <Wine className="h-3 w-3 shrink-0" />
          <span>Sommelier Pairing: {item.pairing}</span>
        </div>
      </div>
    );
  };

  return (
    <section id="menu" className="relative py-24 sm:py-32 border-t border-[#D4AF37]/15 bg-[#0E0B08]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
              Interactive Gastronomy
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
              The Royal{" "}
              <span className="italic font-normal text-gold-gradient">3D Menu Book</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#B8A99A]">
              Turn the leather-bound pages to explore our seasonal Nizami and European atelier
              creations. Tap the heart on any dish to build your personal tasting wishlist.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Dietary Filter */}
            <div className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#14100C] p-1">
              {(["all", "veg", "non-veg"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDietaryFilter(mode)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-wider uppercase transition ${
                    dietaryFilter === mode
                      ? "bg-[#D4AF37] text-[#0B0907]"
                      : "text-[#B8A99A] hover:text-[#F5EFE6]"
                  }`}
                >
                  {mode === "all" ? "All Dishes" : mode === "veg" ? "Vegetarian" : "Non-Veg"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsBookOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#14100C] px-4 py-2 text-[11px] font-semibold tracking-wider uppercase text-[#E7CC75] transition hover:border-[#D4AF37]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              {isBookOpen ? "Close Cover" : "Open Book"}
            </button>
          </div>
        </div>

        {/* Chapter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {MENU_SPREADS.map((spread, idx) => (
              <button
                key={spread.id}
                type="button"
                onClick={() => {
                  setIsBookOpen(true);
                  handleTurnPage(idx);
                }}
                className={`rounded-full border px-4 py-2 text-xs tracking-wider uppercase transition ${
                  isBookOpen && chapterIndex === idx
                    ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#F3DFA2] font-semibold"
                    : "border-[#D4AF37]/20 bg-[#14100C]/60 text-[#A89B8C] hover:border-[#D4AF37]/45 hover:text-[#F5EFE6]"
                }`}
              >
                {spread.chapterNumber}: {spread.title.split(" & ")[0]}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#14100C] px-4 py-1.5 text-xs text-[#E7CC75]">
            <Heart className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            <span>{wishlist.length} Saved to Tasting List</span>
          </div>
        </div>

        {/* 3D Book Stage */}
        <div className="mt-8 book-perspective">
          {!isBookOpen ? (
            /* Closed Embossed Leather Cover */
            <div
              onClick={() => setIsBookOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setIsBookOpen(true)}
              className="mx-auto max-w-md cursor-pointer rounded-r-3xl rounded-l-lg border-2 border-[#D4AF37]/50 bg-gradient-to-br from-[#231911] via-[#150F0A] to-[#0B0806] p-10 text-center shadow-[20px_28px_70px_rgba(0,0,0,0.85)] transition duration-500 hover:scale-[1.02] hover:border-[#D4AF37]"
            >
              <div className="border border-[#D4AF37]/35 p-8 rounded-2xl">
                <Sparkles className="mx-auto h-7 w-7 text-[#D4AF37]" />
                <p className="mt-4 text-[11px] tracking-[0.35em] uppercase text-[#D4AF37]">
                  The Royal Table
                </p>
                <h3 className="mt-3 font-display text-4xl font-semibold text-[#F5EFE6]">
                  Grand Culinary Codex
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#B8A99A]">
                  Four chapters of Royal Deccani heritage and European gastronomy.
                </p>
                <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-2.5 text-xs font-bold tracking-widest uppercase text-[#0B0907]">
                  <LockOpen className="h-3.5 w-3.5" />
                  Click to Open Book
                </div>
              </div>
            </div>
          ) : (
            /* Open Two-Page 3D Spread */
            <div
              className={`relative rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-b from-[#1A140E] to-[#120D09] p-4 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.8)] transition-all duration-300 ${
                isFlipping ? "scale-[0.985] opacity-75 rotate-y-2" : "scale-100 opacity-100"
              }`}
            >
              {/* Center Book Spine Shadow on Desktop */}
              <div className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/60 to-transparent lg:block" />

              {/* Chapter Banner */}
              <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D4AF37]/20 pb-5">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-[#D4AF37]">
                    {currentSpread.chapterNumber} of {MENU_SPREADS.length}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                    {currentSpread.title}
                  </h3>
                  <p className="mt-1 text-xs italic text-[#B8A99A]">{currentSpread.epigraph}</p>
                </div>

                {/* Page Turn Controls */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleTurnPage(chapterIndex - 1)}
                    disabled={chapterIndex === 0}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#0B0907]/70 px-4 py-2 text-xs font-medium text-[#F5EFE6] transition hover:border-[#D4AF37] disabled:opacity-35 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="h-4 w-4 text-[#D4AF37]" />
                    Prev Page
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTurnPage(chapterIndex + 1)}
                    disabled={chapterIndex === MENU_SPREADS.length - 1}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#0B0907]/70 px-4 py-2 text-xs font-medium text-[#F5EFE6] transition hover:border-[#D4AF37] disabled:opacity-35 disabled:cursor-not-allowed"
                  >
                    Next Page
                    <ChevronRight className="h-4 w-4 text-[#D4AF37]" />
                  </button>
                </div>
              </div>

              {/* Left & Right Book Pages */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Left Page */}
                <div className="rounded-2xl border border-[#D4AF37]/15 bg-[#16110C]/80 p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between border-b border-[#D4AF37]/15 pb-3">
                    <h4 className="font-display text-xl italic text-[#E7CC75]">
                      {currentSpread.leftPageTitle}
                    </h4>
                    <span className="text-[11px] tracking-widest uppercase text-[#8D7F70]">
                      Page {chapterIndex * 2 + 1}
                    </span>
                  </div>
                  <div className="space-y-4">
                    {filterItems(currentSpread.leftItems).length > 0 ? (
                      filterItems(currentSpread.leftItems).map(renderDishRow)
                    ) : (
                      <p className="py-6 text-center text-xs text-[#9E8F7F]">
                        No dishes match this dietary filter on this page. Switch to &ldquo;All Dishes&rdquo; to view all selections.
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Page */}
                <div className="rounded-2xl border border-[#D4AF37]/15 bg-[#16110C]/80 p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between border-b border-[#D4AF37]/15 pb-3">
                    <h4 className="font-display text-xl italic text-[#E7CC75]">
                      {currentSpread.rightPageTitle}
                    </h4>
                    <span className="text-[11px] tracking-widest uppercase text-[#8D7F70]">
                      Page {chapterIndex * 2 + 2}
                    </span>
                  </div>
                  <div className="space-y-4">
                    {filterItems(currentSpread.rightItems).length > 0 ? (
                      filterItems(currentSpread.rightItems).map(renderDishRow)
                    ) : (
                      <p className="py-6 text-center text-xs text-[#9E8F7F]">
                        No dishes match this dietary filter on this page. Switch to &ldquo;All Dishes&rdquo; to view all selections.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
