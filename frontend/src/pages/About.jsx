import React from "react";
import { motion } from "framer-motion";
import { Heart, Leaf, Accessibility, CreditCard, Smartphone, Users, ShoppingBag, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const HERO_INTERIOR =
  "https://static.prod-images.emergentagent.com/jobs/0d41dfbc-5494-4ebd-a4b2-61dede56fcb9/images/3033dcf77a7fdc68e6f969b3f2490ed159f3d234a88001b23b12b418a7ba2c2c.png";
const BOBA_HERO =
  "https://static.prod-images.emergentagent.com/jobs/0d41dfbc-5494-4ebd-a4b2-61dede56fcb9/images/af18e3a54034452df61e1d4fd3e383f04a2f52feeb3857a6defe2f94269fcf52.png";

const values = [
  {
    icon: Leaf,
    title: "Freshly brewed, never shortcut",
    text: "We brew tea daily, in small batches. No concentrates, no syrups pretending to be tea.",
  },
  {
    icon: Heart,
    title: "Boba on the house",
    text: "Every milk tea comes with chewy golden boba — included, always. Because boba is the soul.",
  },
  {
    icon: Users,
    title: "A space that hugs you back",
    text: "Bright, spacious, music humming — our shop is designed for slow afternoons, study sessions, and catch-ups.",
  },
];

const amenities = [
  { icon: ShoppingBag, label: "Dine-in" },
  { icon: ShoppingBag, label: "Takeout" },
  { icon: ShoppingBag, label: "Order online" },
  { icon: Accessibility, label: "Wheelchair accessible entrance" },
  { icon: Accessibility, label: "Wheelchair accessible parking" },
  { icon: CreditCard, label: "Credit cards" },
  { icon: CreditCard, label: "Debit cards" },
  { icon: Smartphone, label: "NFC mobile payments" },
];

export default function About() {
  return (
    <div data-testid="about-page" className="bg-[#FDFBF7]">
      {/* HERO */}
      <section className="relative overflow-hidden pt-16 pb-16">
        <div className="absolute -top-10 -right-20 h-80 w-80 rounded-full bg-[#FFDAB9]/50 blur-3xl floaty pointer-events-none" />
        <div className="absolute top-40 -left-20 h-80 w-80 rounded-full bg-[#FFD1DC]/40 blur-3xl floaty-slow pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="font-script text-3xl text-[#B07A8C]">our story</div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-[#333] mt-2 leading-[0.95] tracking-tight">
              A little tea shop
              <br />
              with a <span className="text-[#B07A8C]">big heart.</span>
            </h1>
            <p className="mt-6 text-lg text-[#5C5046] leading-relaxed">
              Ding Tea Lilburn opened with a simple idea: bring genuinely good
              bubble tea to a community that didn't have a closer place to get
              it. We're proudly part of the Ding Tea family — a global tea brand
              born in Taiwan — but our shop in Lilburn is something all our own.
            </p>
            <p className="mt-4 text-[#5C5046] leading-relaxed">
              Founded by Khyati and Bishal, we run this place with curiosity,
              kindness, and a stubborn belief that every cup should taste like
              it was made by someone who actually cares. (We promise — we do.)
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[520px]"
          >
            <div className="absolute top-0 right-0 h-[65%] w-[80%] rounded-[2.5rem] overflow-hidden shadow-[0_30px_80px_rgba(92,80,70,0.15)]">
              <img src={HERO_INTERIOR} alt="Cafe interior" className="h-full w-full object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 h-[55%] w-[60%] rounded-[2.5rem] overflow-hidden shadow-[0_30px_80px_rgba(92,80,70,0.15)] border-8 border-[#FDFBF7]">
              <img src={BOBA_HERO} alt="Boba milk tea" className="h-full w-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="text-center mb-14">
          <div className="font-script text-2xl text-[#B07A8C]">what we care about</div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#333] mt-1">
            Three small promises.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-[2rem] p-8 border border-black/5 hover:-translate-y-1 transition-all shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
              data-testid={`about-value-${i}`}
            >
              <div className="h-14 w-14 rounded-2xl bg-[#F5EBE1] flex items-center justify-center mb-5">
                <v.icon className="h-6 w-6 text-[#B07A8C]" strokeWidth={1.75} />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#333]">{v.title}</h3>
              <p className="text-[#5C5046] mt-3 leading-relaxed">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AMENITIES BENTO */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="rounded-[2.5rem] bg-[#F5EBE1] p-10 sm:p-16">
          <div className="flex flex-col lg:flex-row gap-10 lg:items-end justify-between mb-10">
            <div>
              <div className="font-script text-2xl text-[#B07A8C]">come as you are</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#333] mt-1 leading-tight">
                Everything you need
                <br />for an easy visit.
              </h2>
            </div>
            <Link
              to="/visit"
              data-testid="about-visit-link"
              className="inline-flex items-center gap-2 bg-[#333] text-[#FDFBF7] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#5C5046] transition-all self-start"
            >
              Plan your visit <MapPin className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {amenities.map((a, i) => (
              <div
                key={a.label}
                className="bg-white rounded-3xl p-5 flex flex-col items-start gap-3 border border-black/5"
                data-testid={`about-amenity-${i}`}
              >
                <div className="h-10 w-10 rounded-xl bg-[#FFD1DC]/60 flex items-center justify-center">
                  <a.icon className="h-5 w-5 text-[#B07A8C]" strokeWidth={1.75} />
                </div>
                <div className="text-sm font-semibold text-[#333] leading-snug">{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OWNER QUOTE */}
      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-20 text-center">
        <div className="font-script text-4xl text-[#B07A8C]">a note from the owners</div>
        <p className="font-display text-3xl sm:text-4xl text-[#333] mt-6 leading-snug">
          "Whether you're stopping in for your daily Friday boba or trying
          bubble tea for the first time — we made this place for you. Stay a
          while. Try the strawberry matcha. Tell us about your day."
        </p>
        <div className="mt-8 inline-flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#FFD1DC] to-[#FFDAB9] flex items-center justify-center font-display font-bold text-[#5C5046]">
            K&B
          </div>
          <div className="text-left">
            <div className="font-semibold text-[#333]">Khyati &amp; Bishal</div>
            <div className="text-sm text-[#5C5046]/80">Owners, Ding Tea Lilburn</div>
          </div>
        </div>
      </section>
    </div>
  );
}
