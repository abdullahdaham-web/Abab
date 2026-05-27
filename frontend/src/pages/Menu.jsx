import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { menuCategories } from "../data/menu";
import { Sparkles, CupSoda } from "lucide-react";

export default function Menu() {
  const [active, setActive] = useState("all");

  const visible = useMemo(() => {
    if (active === "all") return menuCategories;
    return menuCategories.filter((c) => c.id === active);
  }, [active]);

  return (
    <div data-testid="menu-page" className="bg-[#FDFBF7]">
      {/* HEADER */}
      <section className="relative overflow-hidden pt-16 pb-12">
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-[#FFD1DC]/45 blur-3xl pointer-events-none" />
        <div className="absolute top-20 -right-20 h-80 w-80 rounded-full bg-[#D0D9CD]/45 blur-3xl pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 text-center">
          <div className="font-script text-3xl text-[#B07A8C]">sip the rainbow</div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-[#333] mt-2 leading-[0.95] tracking-tight">
            Our menu, our love letter
            <br />
            <span className="text-[#5C5046]">to bubble tea.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-[#5C5046] leading-relaxed">
            Every drink is hand-shaken to order. Choose your sweetness, ice level,
            and a topping — boba is always free in our milk teas.
          </p>
        </div>
      </section>

      {/* CATEGORY PILLS */}
      <section className="sticky top-[72px] z-40 bg-[#FDFBF7]/85 backdrop-blur-md border-y border-black/5">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-4 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            <button
              data-testid="menu-filter-all"
              onClick={() => setActive("all")}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                active === "all"
                  ? "bg-[#333] text-[#FDFBF7]"
                  : "bg-white text-[#5C5046] hover:bg-[#F5EBE1] border border-black/5"
              }`}
            >
              All Drinks
            </button>
            {menuCategories.map((c) => (
              <button
                key={c.id}
                data-testid={`menu-filter-${c.id}`}
                onClick={() => setActive(c.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                  active === c.id
                    ? "bg-[#333] text-[#FDFBF7]"
                    : "bg-white text-[#5C5046] hover:bg-[#F5EBE1] border border-black/5"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 space-y-20">
        {visible.map((category, ci) => (
          <motion.div
            key={category.id}
            id={category.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            data-testid={`menu-category-${category.id}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
              <div className="flex items-center gap-4">
                <div
                  className="h-14 w-14 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: category.accent }}
                >
                  <CupSoda className="h-6 w-6 text-[#5C5046]" strokeWidth={1.75} />
                </div>
                <div>
                  <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#333] leading-none">
                    {category.name}
                  </h2>
                  <p className="text-sm text-[#5C5046] mt-2 max-w-md">{category.blurb}</p>
                </div>
              </div>
              <span className="text-xs uppercase tracking-widest font-semibold text-[#5C5046]/60">
                {category.items.length} options
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-3 bg-white rounded-[2rem] p-7 sm:p-10 border border-black/5">
              {category.items.map((item, i) => (
                <div
                  key={item.name}
                  className="flex items-baseline gap-3 py-3 border-b border-dashed border-black/10 last:border-b-0 group"
                  data-testid={`menu-item-${category.id}-${i}`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-semibold text-[#333] text-base group-hover:text-[#B07A8C] transition-colors">
                      {item.name}
                    </div>
                    {item.note && (
                      <div className="text-xs text-[#5C5046]/70 mt-0.5 italic">{item.note}</div>
                    )}
                  </div>
                  <div className="flex-shrink-0 text-sm font-bold text-[#5C5046] tabular-nums">
                    {item.price}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </section>

      {/* CUSTOMIZE STRIP */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16">
        <div className="rounded-[2.5rem] p-10 sm:p-14 bg-[#F5EBE1] grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold text-[#5C5046]">
              <Sparkles className="h-3.5 w-3.5 text-[#B07A8C]" /> Make it yours
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#333] mt-4 leading-tight">
              Sweetness, ice & toppings — your way.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-3xl p-6 border border-black/5">
              <div className="text-xs uppercase tracking-widest text-[#5C5046]/70 font-semibold">Sugar</div>
              <div className="font-display text-2xl font-bold text-[#333] mt-2">0% – 100%</div>
              <div className="text-xs text-[#5C5046] mt-1">In 25% steps</div>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-black/5">
              <div className="text-xs uppercase tracking-widest text-[#5C5046]/70 font-semibold">Ice</div>
              <div className="font-display text-2xl font-bold text-[#333] mt-2">No ice – Extra</div>
              <div className="text-xs text-[#5C5046] mt-1">Pick your chill</div>
            </div>
            <div className="bg-white rounded-3xl p-6 border border-black/5 col-span-2">
              <div className="text-xs uppercase tracking-widest text-[#5C5046]/70 font-semibold">Toppings</div>
              <div className="text-sm text-[#333] mt-2 leading-relaxed">
                Golden boba (free in milk teas), crystal boba, popping boba, lychee jelly, coconut jelly, pudding, cheese foam.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
