import React from "react";
import { motion } from "framer-motion";
import { reviews } from "../data/reviews";
import { StarRow } from "../components/StarRow";
import { Quote, Star, ExternalLink } from "lucide-react";

const palette = ["#FFD1DC", "#FFDAB9", "#D0D9CD", "#F5EBE1"];

export default function Reviews() {
  return (
    <div data-testid="reviews-page" className="bg-[#FDFBF7]">
      {/* HEADER */}
      <section className="relative overflow-hidden pt-16 pb-12">
        <div className="absolute top-10 -left-20 h-80 w-80 rounded-full bg-[#FFD1DC]/45 blur-3xl pointer-events-none" />
        <div className="absolute top-32 -right-20 h-80 w-80 rounded-full bg-[#FFDAB9]/50 blur-3xl pointer-events-none" />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <div className="font-script text-3xl text-[#B07A8C]">kind words</div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#333] mt-2 leading-[0.95] tracking-tight">
            From our regulars,
            <br /><span className="text-[#5C5046]">with love.</span>
          </h1>

          <div className="mt-10 inline-flex items-center gap-5 bg-white px-8 py-5 rounded-[2rem] shadow-[0_15px_40px_rgba(92,80,70,0.08)] border border-black/5">
            <div className="text-left">
              <div className="font-display text-5xl font-bold text-[#333]">4.7</div>
              <div className="text-xs uppercase tracking-widest text-[#5C5046]/70 font-semibold mt-1">Google rating</div>
            </div>
            <div className="h-14 w-px bg-black/10" />
            <div className="text-left">
              <StarRow value={5} size={18} />
              <div className="text-xs text-[#5C5046] mt-2 font-semibold">233+ happy reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS GRID — Masonry-ish via column-count */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              className="break-inside-avoid rounded-[1.75rem] p-7 border border-black/5 hover:-translate-y-1 transition-all duration-500"
              style={{ backgroundColor: palette[i % palette.length] + "55" }}
              data-testid={`review-card-${i}`}
            >
              <Quote className="h-7 w-7 text-[#B07A8C]" strokeWidth={1.5} />
              <p className="font-display text-lg text-[#333] mt-4 leading-relaxed">
                {r.text}
              </p>
              <div className="mt-6 pt-5 border-t border-black/10 flex items-center gap-3">
                <div
                  className="h-11 w-11 rounded-full flex items-center justify-center font-display font-bold text-[#5C5046] shrink-0 bg-white"
                >
                  {r.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-[#333] text-sm truncate">{r.name}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <StarRow value={r.rating} size={12} />
                    <span className="text-[11px] text-[#5C5046]/70">{r.time}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="https://www.google.com/maps/place/Ding+Tea+Lilburn"
            target="_blank"
            rel="noreferrer"
            data-testid="reviews-google-link"
            className="inline-flex items-center gap-2 bg-[#333] text-[#FDFBF7] px-6 py-3.5 rounded-full text-sm font-semibold hover:bg-[#5C5046] hover:-translate-y-0.5 transition-all"
          >
            Read all reviews on Google
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
