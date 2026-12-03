import { useState, type FormEvent } from "react";
import { Sparkles, Check } from "lucide-react";

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#080605] pt-16 pb-24 sm:pb-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF37]/15">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-[0.16em] uppercase text-[#F5EFE6]">
              The Royal Table
            </p>
            <p className="mt-1 text-[11px] tracking-[0.28em] uppercase text-[#D4AF37]">
              An Experience Beyond Taste · Hyderabad
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#9E8F7F]">
              Royal Indian heritage meets European craft in the heart of Jubilee Hills. Open daily
              for Royal Lunch and Candlelit Evening Service.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#BEB1A2]">
              <li>
                <a href="#about" className="hover:text-[#D4AF37] transition">
                  Culinary Heritage
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#D4AF37] transition">
                  Interactive 3D Menu Book
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-[#D4AF37] transition">
                  Today&apos;s Privileges
                </a>
              </li>
              <li>
                <a href="#signature" className="hover:text-[#D4AF37] transition">
                  Signature Creations
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-[#D4AF37] transition">
                  Candlelit Reservations
                </a>
              </li>
            </ul>
          </div>

          {/* Royal Circle Newsletter */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
              The Royal Circle
            </p>
            <p className="mt-3 text-xs text-[#9E8F7F]">
              Receive invitations to seasonal Chef&apos;s Table evenings and vintage cellar tastings.
            </p>
            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2 text-xs text-[#E7CC75]">
                <Check className="h-3.5 w-3.5" />
                Welcome to The Royal Circle.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="flex-1 rounded-full border border-[#D4AF37]/25 bg-[#120E0A] px-4 py-2.5 text-xs text-[#F5EFE6] placeholder:text-[#6B6156] focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37] px-5 py-2.5 text-[11px] font-bold tracking-wider uppercase text-[#0B0907] transition hover:brightness-110"
                >
                  <Sparkles className="h-3 w-3" />
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#7F7366]">
          <p>© {new Date().getFullYear()} The Royal Table, Hyderabad. All rights reserved.</p>
          <p>Road No. 45, Jubilee Hills · Luxury Fine Dining</p>
        </div>
      </div>
    </footer>
  );
}
