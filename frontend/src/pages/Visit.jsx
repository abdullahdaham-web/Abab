import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Clock,
  Accessibility,
  CreditCard,
  Smartphone,
  ShoppingBag,
  ExternalLink,
} from "lucide-react";

const hours = [
  { day: "Monday", time: "11:00 AM – 9:30 PM" },
  { day: "Tuesday", time: "11:00 AM – 9:30 PM" },
  { day: "Wednesday", time: "11:00 AM – 9:30 PM" },
  { day: "Thursday", time: "11:00 AM – 9:30 PM" },
  { day: "Friday", time: "11:00 AM – 10:00 PM" },
  { day: "Saturday", time: "11:00 AM – 10:00 PM" },
  { day: "Sunday", time: "12:00 PM – 9:00 PM" },
];

export default function Visit() {
  const todayIdx = (new Date().getDay() + 6) % 7; // align so Monday=0

  return (
    <div data-testid="visit-page" className="bg-[#FDFBF7]">
      {/* HEADER */}
      <section className="relative overflow-hidden pt-16 pb-10">
        <div className="absolute -top-10 -right-20 h-80 w-80 rounded-full bg-[#D0D9CD]/45 blur-3xl pointer-events-none" />
        <div className="absolute top-10 -left-20 h-80 w-80 rounded-full bg-[#FFDAB9]/45 blur-3xl pointer-events-none" />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <div className="font-script text-3xl text-[#B07A8C]">come say hi</div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#333] mt-2 leading-[0.95] tracking-tight">
            Visit us in Lilburn.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-[#5C5046] leading-relaxed">
            We're right off Five Forks Trickum Rd, easy parking, comfy seating —
            and the kettle is always warm.
          </p>
        </div>
      </section>

      {/* MAP + INFO */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 rounded-[2rem] overflow-hidden border border-black/5 shadow-[0_15px_50px_rgba(92,80,70,0.08)] h-[420px] lg:h-[560px]"
            data-testid="visit-map-container"
          >
            <iframe
              title="Ding Tea Lilburn location"
              src="https://www.google.com/maps?q=4101+Five+Forks+Trickum+Rd+SW+Suite+200,+Lilburn,+GA+30047&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-5"
          >
            <div className="rounded-[2rem] p-7 bg-white border border-black/5">
              <div className="text-xs uppercase tracking-widest font-semibold text-[#5C5046]/70">Address</div>
              <div className="flex items-start gap-3 mt-3">
                <MapPin className="h-5 w-5 text-[#B07A8C] mt-0.5" />
                <div className="text-[#333] leading-relaxed">
                  4101 Five Forks Trickum Rd SW<br />Suite 200<br />Lilburn, GA 30047
                </div>
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=4101+Five+Forks+Trickum+Rd+SW+Suite+200,+Lilburn,+GA+30047"
                target="_blank"
                rel="noreferrer"
                data-testid="visit-directions-btn"
                className="mt-5 inline-flex items-center gap-2 bg-[#FFD1DC] text-[#333] px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#FFB6C1] hover:-translate-y-0.5 transition-all"
              >
                Get directions <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-[2rem] p-7 bg-[#F5EBE1] border border-black/5">
              <div className="text-xs uppercase tracking-widest font-semibold text-[#5C5046]/70">Contact</div>
              <div className="flex items-center gap-3 mt-3">
                <Phone className="h-5 w-5 text-[#B07A8C]" />
                <a
                  href="tel:+14702754539"
                  data-testid="visit-phone-link"
                  className="text-[#333] hover:underline text-lg font-semibold"
                >
                  (470) 275-4539
                </a>
              </div>
              <a
                href="https://www.dingtea.com"
                target="_blank"
                rel="noreferrer"
                data-testid="visit-order-online-btn"
                className="mt-4 inline-flex items-center gap-2 bg-[#333] text-[#FDFBF7] px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#5C5046] hover:-translate-y-0.5 transition-all"
              >
                <ShoppingBag className="h-4 w-4" /> Order online
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOURS + FEATURES */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-12 grid lg:grid-cols-2 gap-6">
        {/* Hours */}
        <div className="rounded-[2rem] p-8 sm:p-10 bg-white border border-black/5" data-testid="visit-hours">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-12 w-12 rounded-2xl bg-[#FFDAB9] flex items-center justify-center">
              <Clock className="h-5 w-5 text-[#5C5046]" />
            </div>
            <h2 className="font-display text-3xl font-bold text-[#333]">Hours</h2>
          </div>
          <ul className="divide-y divide-black/5">
            {hours.map((h, i) => (
              <li
                key={h.day}
                className={`flex justify-between py-3 ${
                  i === todayIdx ? "font-bold text-[#B07A8C]" : "text-[#333]"
                }`}
              >
                <span className="flex items-center gap-2">
                  {h.day}
                  {i === todayIdx && (
                    <span className="text-[10px] uppercase tracking-widest bg-[#FFD1DC] text-[#333] px-2 py-0.5 rounded-full">Today</span>
                  )}
                </span>
                <span className="tabular-nums">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Features */}
        <div className="rounded-[2rem] p-8 sm:p-10 bg-[#D0D9CD]/40 border border-black/5">
          <h2 className="font-display text-3xl font-bold text-[#333] mb-6">Good to know</h2>

          <div className="space-y-6">
            <div>
              <div className="text-xs uppercase tracking-widest font-semibold text-[#5C5046]/70 mb-3">Services</div>
              <div className="flex flex-wrap gap-2">
                {["Dine-in", "Takeout", "Order online"].map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full text-sm font-semibold text-[#333] border border-black/5"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 text-[#B07A8C]" />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest font-semibold text-[#5C5046]/70 mb-3">Accessibility</div>
              <div className="flex flex-wrap gap-2">
                {["Wheelchair accessible entrance", "Wheelchair accessible parking"].map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full text-sm font-semibold text-[#333] border border-black/5"
                  >
                    <Accessibility className="h-3.5 w-3.5 text-[#B07A8C]" />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest font-semibold text-[#5C5046]/70 mb-3">Payments</div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full text-sm font-semibold text-[#333] border border-black/5">
                  <CreditCard className="h-3.5 w-3.5 text-[#B07A8C]" /> Credit cards
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full text-sm font-semibold text-[#333] border border-black/5">
                  <CreditCard className="h-3.5 w-3.5 text-[#B07A8C]" /> Debit cards
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white px-4 py-2 rounded-full text-sm font-semibold text-[#333] border border-black/5">
                  <Smartphone className="h-3.5 w-3.5 text-[#B07A8C]" /> NFC mobile payments
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
