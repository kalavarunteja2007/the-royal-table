import { Star, Quote, Award } from "lucide-react";
import { GUEST_REVIEWS } from "@/data/royalData";

const ACCOLADES = [
  "Condé Nast Traveller Top Tables",
  "Times Food & Nightlife Award 2026",
  "Culinary Guild of Hyderabad · 5 Crowns",
  "Wine Spectator Award of Excellence",
];

export function Reviews() {
  return (
    <section id="reviews" className="relative py-24 sm:py-32 border-t border-[#D4AF37]/15">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            Acclaim &amp; Guest Chronicles
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Words from Our{" "}
            <span className="italic font-normal text-gold-gradient">Honoured Guests</span>
          </h2>
        </div>

        {/* Press Accolade Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {ACCOLADES.map((badge) => (
            <div
              key={badge}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#14100C] px-4 py-2 text-xs tracking-wider uppercase text-[#D8CEC0]"
            >
              <Award className="h-3.5 w-3.5 text-[#D4AF37]" />
              {badge}
            </div>
          ))}
        </div>

        {/* Guest Review Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {GUEST_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/20 bg-[#14100C]/90 p-7 transition hover:border-[#D4AF37]/50"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#D4AF37]">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#D4AF37]/30" />
                </div>

                <p className="mt-5 font-display text-xl italic leading-relaxed text-[#F5EFE6]">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-7 border-t border-[#D4AF37]/15 pt-4">
                <p className="text-sm font-semibold text-[#F5EFE6]">{review.guest}</p>
                <p className="text-xs text-[#9E8F7F]">{review.role}</p>
                <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-wider text-[#D4AF37]">
                  <span>{review.occasion}</span>
                  <span className="text-[#B8A99A]">{review.dishMentioned}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
