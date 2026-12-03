import { useState } from "react";
import { Check, Copy, Sparkles, Clock, ArrowRight } from "lucide-react";
import { TODAY_OFFERS } from "@/data/royalData";

export function Offers() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section id="offers" className="relative py-24 sm:py-32 border-t border-[#D4AF37]/15">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            Curated Privileges
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Today&apos;s Royal{" "}
            <span className="italic font-normal text-gold-gradient">Offers &amp; Salons</span>
          </h2>
          <p className="mt-4 text-sm text-[#B8A99A]">
            Seasonal tasting journeys and evening sommelier privileges available exclusively for
            guests reserving online in Hyderabad.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TODAY_OFFERS.map((offer) => {
            const isCopied = copiedCode === offer.privilegeCode;
            return (
              <div
                key={offer.id}
                className="group flex flex-col justify-between rounded-3xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#17120D] to-[#100C09] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/60 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#E7CC75]">
                      <Sparkles className="h-3 w-3" />
                      {offer.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#9E8F7F]">
                      <Clock className="h-3 w-3 text-[#D4AF37]" />
                      {offer.timing}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
                    {offer.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium tracking-wider uppercase text-[#D4AF37]/90">
                    {offer.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#BEB1A2]">
                    {offer.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#D4AF37]/15 pt-4">
                    {offer.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-[#D8CEC0]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[#D4AF37]/20 pt-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] tracking-widest uppercase text-[#9E8F7F]">
                        Privilege Tariff
                      </p>
                      <p className="font-display text-xl font-semibold text-[#F5EFE6]">
                        {offer.priceLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(offer.privilegeCode)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/35 bg-[#0B0907] px-3 py-2 text-xs font-mono text-[#E7CC75] transition hover:border-[#D4AF37]"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {offer.privilegeCode}
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href="#reservation"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-[#F3DFA2] transition hover:bg-[#D4AF37] hover:text-[#0B0907]"
                  >
                    Reserve with Privilege
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
