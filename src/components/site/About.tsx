import { Flame, Wine, Sparkles } from "lucide-react";

const PILLARS = [
  {
    icon: Flame,
    title: "Copper-Pot Dum & Sous-Vide",
    text: "Our chefs pair 14-hour charcoal-pit Nizami dum simmering with French temperature-controlled precision for unrivalled depth.",
  },
  {
    icon: Sparkles,
    title: "Pampore Saffron & Black Truffle",
    text: "Single-estate Deccan spices, hand-harvested Kashmiri saffron, and seasonal Périgord truffles sourced weekly.",
  },
  {
    icon: Wine,
    title: "Candlelit Silver Service",
    text: "Every course arrives with tableside theatre—smoking sandalwood cloches, warm bone-marrow jus, and sommelier pairings.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 border-t border-[#D4AF37]/15">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#14100C] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=85"
                alt="Intimate fine dining plating at The Royal Table"
                className="h-[460px] w-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0907] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-[#D4AF37]/30 bg-[#0B0907]/85 p-5 backdrop-blur-md">
                <p className="font-display text-xl italic text-[#F3DFA2]">
                  “We do not merely serve dinner; we stage an heirloom memory beneath candlelight.”
                </p>
                <p className="mt-2 text-xs tracking-[0.2em] uppercase text-[#B8A99A]">
                  — Chef Mir Osman &amp; Chef Laurent Moreau
                </p>
              </div>
            </div>
          </div>

          {/* Right Narrative */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
              Our Culinary Heritage
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold leading-tight text-[#F5EFE6]">
              Royal Indian Heritage Meets{" "}
              <span className="italic font-normal text-gold-gradient">European Craft</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#C4B7A8]">
              Inspired by the grand banquet halls of the Asaf Jahi Nizams and the disciplined
              sauciers of Paris and Milan, <strong className="text-[#F5EFE6]">The Royal Table</strong>{" "}
              transforms Hyderabad&apos;s culinary royalty into an intimate contemporary dining
              ceremony.
            </p>

            {/* 3 Pillars */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#D4AF37]/20 bg-[#14100C]/90 p-5 transition hover:border-[#D4AF37]/50"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#F5EFE6]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A89B8C]">{pillar.text}</p>
                  </div>
                );
              })}
            </div>

            {/* Stats Row */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#D4AF37]/20 pt-8">
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#D4AF37]">32+</p>
                <p className="mt-1 text-xs tracking-wider uppercase text-[#A89B8C]">
                  Rare Single-Estate Spices
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#D4AF37]">140</p>
                <p className="mt-1 text-xs tracking-wider uppercase text-[#A89B8C]">
                  Old World Cellar Labels
                </p>
              </div>
              <div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#D4AF37]">4.9★</p>
                <p className="mt-1 text-xs tracking-wider uppercase text-[#A89B8C]">
                  Guest Dining Rating
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
