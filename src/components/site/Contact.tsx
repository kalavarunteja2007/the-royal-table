import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, Car, Send, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 border-t border-[#D4AF37]/15">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Location & Concierge Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
                Hyderabad Sanctuary
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
                Visit{" "}
                <span className="italic font-normal text-gold-gradient">The Royal Table</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B8A99A]">
                Nestled behind hand-carved sandstone arches on Road No. 45, Jubilee Hills, our
                dining room welcomes intimate dinners, private celebrations, and bespoke tastings.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#14100C] p-5">
                <MapPin className="h-5 w-5 text-[#D4AF37]" />
                <h3 className="mt-3 font-display text-xl font-semibold text-[#F5EFE6]">Address</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B8A99A]">
                  Plot 84, Road No. 45, Jubilee Hills,
                  <br />
                  Hyderabad, Telangana 500033
                </p>
              </div>

              <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#14100C] p-5">
                <Clock className="h-5 w-5 text-[#D4AF37]" />
                <h3 className="mt-3 font-display text-xl font-semibold text-[#F5EFE6]">
                  Dining Hours
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B8A99A]">
                  Lunch: 12:30 PM – 3:30 PM
                  <br />
                  Candlelit Dinner: 7:00 PM – 11:45 PM
                </p>
              </div>

              <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#14100C] p-5">
                <Phone className="h-5 w-5 text-[#D4AF37]" />
                <h3 className="mt-3 font-display text-xl font-semibold text-[#F5EFE6]">
                  Concierge Desk
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B8A99A]">
                  +91 40 2355 8899
                  <br />
                  concierge@theroyaltable.in
                </p>
              </div>

              <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#14100C] p-5">
                <Car className="h-5 w-5 text-[#D4AF37]" />
                <h3 className="mt-3 font-display text-xl font-semibold text-[#F5EFE6]">
                  Valet &amp; Etiquette
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B8A99A]">
                  Complimentary Chauffeur Valet
                  <br />
                  Smart Elegant Evening Attire
                </p>
              </div>
            </div>
          </div>

          {/* Right Private Dining / Concierge Inquiry */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-3xl border border-[#D4AF37]/25 bg-[#14100C] p-7 sm:p-9">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
                <Mail className="h-4 w-4" />
                Private Durbar &amp; Bespoke Events
              </div>
              <h3 className="mt-3 font-display text-3xl font-semibold text-[#F5EFE6]">
                Write to Our Maître d&apos;
              </h3>
              <p className="mt-2 text-xs text-[#A89B8C]">
                Planning a private celebration, wine-paired corporate evening, or bespoke tasting
                menu? Our hospitality director responds within two hours.
              </p>

              {sent ? (
                <div className="mt-8 rounded-2xl border border-[#D4AF37]/30 bg-[#0B0907]/80 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-[#D4AF37]" />
                  <p className="mt-3 font-display text-2xl text-[#F5EFE6]">
                    Inquiry Received with Gratitude
                  </p>
                  <p className="mt-1 text-xs text-[#B8A99A]">
                    Our Jubilee Hills concierge team will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-5 text-xs uppercase tracking-widest text-[#D4AF37] underline underline-offset-4"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6B6156] focus:border-[#D4AF37] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6B6156] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Event Type (e.g. Private Durbar Dinner for 10)"
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6B6156] focus:border-[#D4AF37] focus:outline-none"
                  />
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your preferred date, culinary wishes, or floral/musical touches..."
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6B6156] focus:border-[#D4AF37] focus:outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/15 px-7 py-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#F3DFA2] transition hover:bg-[#D4AF37] hover:text-[#0B0907]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Concierge Note
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
