import { useState, type FormEvent } from "react";
import { CalendarCheck, CheckCircle2, Sparkles, Users, Clock, Utensils } from "lucide-react";
import { SEATING_OPTIONS } from "@/data/royalData";

const TIME_SLOTS = ["1:00 PM (Lunch)", "7:00 PM", "8:00 PM", "9:00 PM", "10:15 PM"];

export function Reservation() {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState("8:00 PM");
  const [guests, setGuests] = useState("2");
  const [seating, setSeating] = useState(SEATING_OPTIONS[0].id);
  const [occasion, setOccasion] = useState("Candlelit Evening");
  const [offerCode, setOfferCode] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const selectedSeatingObj =
    SEATING_OPTIONS.find((opt) => opt.id === seating) ?? SEATING_OPTIONS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomCode = `TRT-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(randomCode);
  };

  return (
    <section
      id="reservation"
      className="relative py-24 sm:py-32 border-t border-[#D4AF37]/15 bg-[#0E0B08]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
            Table Concierge
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Reserve Your{" "}
            <span className="italic font-normal text-gold-gradient">Candlelit Table</span>
          </h2>
          <p className="mt-3 text-sm text-[#B8A99A]">
            Select your preferred dining alcove, evening seating, and privilege code. Instant
            royal confirmation for Road No. 45, Jubilee Hills.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-[#D4AF37]/30 bg-[#14100C] p-6 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
          {confirmedRef ? (
            <div className="py-10 text-center max-w-lg mx-auto">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 text-[#D4AF37]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <p className="mt-5 text-xs font-semibold tracking-[0.28em] uppercase text-[#D4AF37]">
                Reservation Confirmed
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F5EFE6]">
                We Await Your Arrival, {name || "Honoured Guest"}
              </h3>
              <p className="mt-3 text-sm text-[#B8A99A]">
                Reference <span className="font-mono font-semibold text-[#F3DFA2]">{confirmedRef}</span>{" "}
                has been reserved for <strong className="text-[#F5EFE6]">{guests} guests</strong> on{" "}
                <strong className="text-[#F5EFE6]">{date}</strong> at{" "}
                <strong className="text-[#F5EFE6]">{timeSlot}</strong> in the{" "}
                <strong className="text-[#F3DFA2]">{selectedSeatingObj.name}</strong>.
              </p>
              {offerCode.trim() && (
                <p className="mt-2 text-xs text-[#E7CC75]">
                  Privilege Code Applied: <span className="font-mono">{offerCode.toUpperCase()}</span>
                </p>
              )}
              <button
                type="button"
                onClick={() => setConfirmedRef(null)}
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-[#F3DFA2] transition hover:bg-[#D4AF37] hover:text-[#0B0907]"
              >
                Modify or Book Another Table
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Seating Selector Cards */}
              <div>
                <label className="block text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37] mb-3">
                  1. Choose Your Dining Room
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {SEATING_OPTIONS.map((opt) => {
                    const active = seating === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSeating(opt.id)}
                        className={`text-left rounded-2xl border p-4 transition ${
                          active
                            ? "border-[#D4AF37] bg-[#D4AF37]/12 shadow-[0_0_24px_rgba(212,175,55,0.12)]"
                            : "border-[#D4AF37]/20 bg-[#0B0907]/60 hover:border-[#D4AF37]/45"
                        }`}
                      >
                        <p className="font-display text-lg font-semibold text-[#F5EFE6]">
                          {opt.name}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-[#A89B8C]">{opt.desc}</p>
                        <p className="mt-2.5 text-[10px] tracking-widest uppercase text-[#D4AF37]">
                          {opt.capacity}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date, Time, Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="res-date"
                    className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#D8CEC0] mb-2"
                  >
                    <CalendarCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#D8CEC0] mb-2"
                  >
                    <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Seating Time
                  </label>
                  <select
                    id="res-time"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-guests"
                    className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#D8CEC0] mb-2"
                  >
                    <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Party Size
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                  >
                    {["1", "2", "3", "4", "6", "8", "10", "12"].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === "1" ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guest Info & Occasion */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-medium tracking-wider uppercase text-[#D8CEC0] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    placeholder="e.g. Vikramaditya Rao"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6B6156] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-xs font-medium tracking-wider uppercase text-[#D8CEC0] mb-2"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    placeholder="+91 98490 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6B6156] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-occasion"
                    className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#D8CEC0] mb-2"
                  >
                    <Utensils className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Occasion
                  </label>
                  <select
                    id="res-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option>Candlelit Evening</option>
                    <option>Anniversary Celebration</option>
                    <option>Birthday Dinner</option>
                    <option>Executive Hosting</option>
                    <option>Proposal Table</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-code"
                    className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#D8CEC0] mb-2"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
                    Privilege Code
                  </label>
                  <input
                    id="res-code"
                    type="text"
                    placeholder="ROYAL7 / CELLAR20"
                    value={offerCode}
                    onChange={(e) => setOfferCode(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm font-mono uppercase text-[#F5EFE6] placeholder:text-[#6B6156] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="res-notes"
                  className="block text-xs font-medium tracking-wider uppercase text-[#D8CEC0] mb-2"
                >
                  Dietary Notes or Sommelier Preferences (Optional)
                </label>
                <input
                  id="res-notes"
                  type="text"
                  placeholder="Allergies, floral centerpiece request, or preferred vintage..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0907] px-4 py-3 text-sm text-[#F5EFE6] placeholder:text-[#6B6156] focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D4AF37]/20 pt-6">
                <p className="text-xs text-[#9E8F7F]">
                  Smart Elegant Dress Code · Complimentary Valet Parking at Main Porte-Cochère
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8C96F] to-[#C29729] px-8 py-3.5 text-xs font-bold tracking-[0.2em] uppercase text-[#0B0907] shadow-[0_10px_30px_rgba(212,175,55,0.28)] transition hover:brightness-110"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Confirm Royal Table
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
