import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  MapPin,
  Clock,
  Phone,
  Sparkles,
  Leaf,
  Heart,
  CupSoda,
  ArrowRight,
  Star,
} from "lucide-react";
import { StarRow } from "../components/StarRow";

const HERO_INTERIOR =
  "https://static.prod-images.emergentagent.com/jobs/0d41dfbc-5494-4ebd-a4b2-61dede56fcb9/images/3033dcf77a7fdc68e6f969b3f2490ed159f3d234a88001b23b12b418a7ba2c2c.png";
const BOBA_HERO =
  "https://static.prod-images.emergentagent.com/jobs/0d41dfbc-5494-4ebd-a4b2-61dede56fcb9/images/af18e3a54034452df61e1d4fd3e383f04a2f52feeb3857a6defe2f94269fcf52.png";
const BOBA_LIFESTYLE =
  "https://images.pexels.com/photos/6412836/pexels-photo-6412836.jpeg";
const PASTRIES =
  "https://images.pexels.com/photos/31646078/pexels-photo-31646078.jpeg";

const featuredDrinks = [
  {
    name: "Strawberry Matcha Latte",
    desc: "Pretty layered, fruity & creamy — a guest favorite.",
    price: "$6.95",
    img: "https://images.unsplash.com/photo-1592920043720-cd03098e8e89?auto=format&fit=crop&w=900&q=80",
    color: "#FFD1DC",
  },
  {
    name: "Brown Sugar Milk Tea",
    desc: "Rich caramelized swirl with chewy golden boba.",
    price: "$6.50",
    img: "https://images.unsplash.com/photo-1558857563-c0c6ee6ff8bd?auto=format&fit=crop&w=900&q=80",
    color: "#FFDAB9",
  },
  {
    name: "Mango Cream Slush",
    desc: "Bursting with real fruit flavor — bright & refreshing.",
    price: "$6.75",
    img: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?auto=format&fit=crop&w=900&q=80",
    color: "#D0D9CD",
  },
];

const highlights = [
  { icon: Leaf, title: "Freshly Brewed", text: "Tea brewed daily — never from concentrate." },
  { icon: Heart, title: "Boba Included", text: "Every milk tea comes with chewy boba — no extra charge." },
  { icon: Sparkles, title: "30+ Flavors", text: "Milk teas, fruit teas, slushes, lattes & toppings galore." },
  { icon: CupSoda, title: "Sweetness Your Way", text: "Customize sugar & ice levels to match your mood." },
];

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: "easeOut" },
  }),
};

export default function Home() {
  return (
    <div data-testid="home-page" className="bg-[#FDFBF7]">
      {/* HERO */}
      <section className="relative overflow-hidden pt-8 pb-24 sm:pb-32">
        {/* decorative blobs */}
        <div className="absolute top-20 -left-32 h-96 w-96 rounded-full bg-[#FFD1DC]/55 blur-3xl floaty-slow pointer-events-none" />
        <div className="absolute top-48 -right-20 h-80 w-80 rounded-full bg-[#FFDAB9]/60 blur-3xl floaty pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#D0D9CD]/45 blur-3xl pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
            <motion.div variants={fade} custom={0} className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-black/5">
              <StarRow value={5} size={14} />
              <span className="text-xs font-semibold text-[#5C5046]">4.7 · 233 Google reviews</span>
            </motion.div>

            <motion.h1
              variants={fade}
              custom={1}
              className="font-display mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold text-[#333] leading-[0.95] tracking-tight"
            >
              Sweet sips,
              <br />
              <span className="font-script text-[#B07A8C] font-normal text-6xl sm:text-7xl lg:text-8xl">cozy moments,</span>
              <br />
              <span className="text-[#5C5046]">freshly brewed.</span>
            </motion.h1>

            <motion.p
              variants={fade}
              custom={2}
              className="mt-6 text-lg text-[#5C5046] max-w-xl leading-relaxed"
            >
              Welcome to <span className="font-semibold">Ding Tea Lilburn</span> —
              a bright, welcoming bubble tea sanctuary in Lilburn, GA. Hand-shaken
              teas, chewy boba (always included), and a vibe that feels like a hug.
            </motion.p>

            <motion.div variants={fade} custom={3} className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.dingtea.com"
                target="_blank"
                rel="noreferrer"
                data-testid="hero-order-online-btn"
                className="inline-flex items-center gap-2 bg-[#333] text-[#FDFBF7] px-7 py-3.5 rounded-full text-base font-semibold hover:bg-[#5C5046] hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
              >
                <ShoppingBag className="h-5 w-5" />
                Order Online
              </a>
              <Link
                to="/menu"
                data-testid="hero-menu-btn"
                className="inline-flex items-center gap-2 bg-[#FFD1DC] text-[#333] px-7 py-3.5 rounded-full text-base font-semibold hover:bg-[#FFB6C1] hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore the menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div variants={fade} custom={4} className="mt-10 flex flex-wrap gap-6 text-sm text-[#5C5046]">
              <div className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#B07A8C]" />
                Open today · Closes 9:30 PM
              </div>
              <div className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#B07A8C]" />
                Lilburn, GA 30047
              </div>
              <div className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#B07A8C]" />
                (470) 275-4539
              </div>
            </motion.div>
          </motion.div>

          {/* Right hero collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative h-[460px] sm:h-[560px]"
          >
            <div className="absolute top-0 right-0 h-[70%] w-[78%] rounded-[2.5rem] overflow-hidden shadow-[0_20px_60px_rgba(176,122,140,0.18)]">
              <img
                src={BOBA_HERO}
                alt="Brown sugar boba milk tea"
                className="h-full w-full object-cover"
                data-testid="hero-image-boba"
              />
            </div>
            <div className="absolute bottom-0 left-0 h-[58%] w-[68%] rounded-[2.5rem] overflow-hidden shadow-[0_20px_60px_rgba(176,122,140,0.15)] border-8 border-[#FDFBF7]">
              <img
                src={HERO_INTERIOR}
                alt="Ding Tea Lilburn interior"
                className="h-full w-full object-cover"
                data-testid="hero-image-interior"
              />
            </div>
            <div className="absolute top-3 left-3 bg-white px-4 py-3 rounded-2xl shadow-md flex items-center gap-2 floaty">
              <div className="h-9 w-9 rounded-full bg-[#FFD1DC] flex items-center justify-center">
                <Heart className="h-4 w-4 text-[#B07A8C] fill-[#B07A8C]" />
              </div>
              <div className="text-xs">
                <div className="font-semibold text-[#333]">Free Boba</div>
                <div className="text-[#5C5046]/70">in every milk tea</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-3xl p-7 border border-black/5 hover:-translate-y-1 transition-all duration-500 shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
              data-testid={`highlight-card-${i}`}
            >
              <div className="h-12 w-12 rounded-2xl bg-[#F5EBE1] flex items-center justify-center mb-4">
                <h.icon className="h-5 w-5 text-[#B07A8C]" strokeWidth={2} />
              </div>
              <h3 className="font-display text-lg font-bold text-[#333]">{h.title}</h3>
              <p className="text-sm text-[#5C5046] mt-2 leading-relaxed">{h.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURED DRINKS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-script text-2xl text-[#B07A8C]">guest favorites</div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#333] mt-1">
              Today's sweetest picks.
            </h2>
          </div>
          <Link
            to="/menu"
            data-testid="home-view-full-menu-link"
            className="inline-flex items-center gap-1.5 text-[#333] font-semibold hover:gap-3 transition-all"
          >
            View full menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredDrinks.map((d, i) => (
            <motion.div
              key={d.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group rounded-[2rem] overflow-hidden border border-black/5 bg-white hover:-translate-y-2 transition-all duration-500"
              data-testid={`featured-drink-${i}`}
            >
              <div className="aspect-[4/5] overflow-hidden relative" style={{ backgroundColor: d.color }}>
                <img
                  src={d.img}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-sm font-bold text-[#333]">
                  {d.price}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-[#333]">{d.name}</h3>
                <p className="text-sm text-[#5C5046] mt-1.5 leading-relaxed">{d.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* COZY STORY SECTION */}
      <section className="relative py-24 bg-[#F5EBE1] overflow-hidden">
        <div className="absolute -top-20 right-10 h-60 w-60 rounded-full bg-[#FFD1DC]/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-[#D0D9CD]/40 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[2.5rem] overflow-hidden shadow-[0_30px_80px_rgba(92,80,70,0.12)]"
          >
            <img
              src={BOBA_LIFESTYLE}
              alt="Hand holding iced milk tea"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
              data-testid="cozy-section-image"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="font-script text-3xl text-[#B07A8C]">our little corner</div>
            <h2 className="font-display text-5xl font-bold text-[#333] mt-2 leading-tight">
              A bright, beautiful spot to slow down.
            </h2>
            <p className="text-lg text-[#5C5046] mt-6 leading-relaxed">
              The outside doesn't match the inside — guests are often surprised
              walking in. Pastel walls, cozy seating, and the smell of freshly
              brewed tea. We're proud to bring authentic bubble tea to Lilburn
              with a vibe that feels like a sweet escape.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="bg-white rounded-3xl p-5 text-center border border-black/5">
                <div className="font-display text-3xl font-bold text-[#333]">4.7</div>
                <div className="text-xs text-[#5C5046] mt-1">Google rating</div>
              </div>
              <div className="bg-white rounded-3xl p-5 text-center border border-black/5">
                <div className="font-display text-3xl font-bold text-[#333]">233+</div>
                <div className="text-xs text-[#5C5046] mt-1">Happy reviews</div>
              </div>
              <div className="bg-white rounded-3xl p-5 text-center border border-black/5">
                <div className="font-display text-3xl font-bold text-[#333]">30+</div>
                <div className="text-xs text-[#5C5046] mt-1">Tea flavors</div>
              </div>
            </div>
            <Link
              to="/about"
              data-testid="home-about-link"
              className="mt-8 inline-flex items-center gap-2 bg-[#333] text-[#FDFBF7] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#5C5046] transition-all"
            >
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SWEETS SECTION */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="font-script text-3xl text-[#B07A8C]">treat yourself</div>
          <h2 className="font-display text-5xl font-bold text-[#333] mt-2 leading-tight">
            Pastries & sweets, baked fresh.
          </h2>
          <p className="text-lg text-[#5C5046] mt-6 leading-relaxed">
            Pair your boba with treats from <span className="font-semibold">Mozart Bakery</span> and
            <span className="font-semibold"> Little Miss Sweets</span> — red velvet,
            macarons, ganache slices, fruit pebbles rice crispy and more. Locally
            sourced, lovingly displayed.
          </p>
          <Link
            to="/menu"
            data-testid="home-sweets-menu-link"
            className="mt-8 inline-flex items-center gap-2 bg-[#FFDAB9] text-[#333] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#FFC892] transition-all"
          >
            Browse menu <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[2.5rem] overflow-hidden shadow-[0_30px_80px_rgba(92,80,70,0.12)]"
        >
          <img
            src={PASTRIES}
            alt="Pastries & desserts display"
            loading="lazy"
            className="w-full aspect-[5/4] object-cover"
            data-testid="sweets-section-image"
          />
        </motion.div>
      </section>

      {/* VISIT TEASER */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-12">
        <div className="relative rounded-[2.5rem] overflow-hidden p-10 sm:p-16 bg-gradient-to-br from-[#FFD1DC] via-[#FFDAB9] to-[#D0D9CD]">
          <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-white/30 blur-2xl" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="font-script text-2xl text-[#5C5046]">come see us</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#333] mt-1 leading-tight">
                Cozy seating.
                <br /> Cute drinks.
                <br /> Always free boba.
              </h2>
            </div>
            <div className="bg-white/85 backdrop-blur rounded-3xl p-7">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="h-5 w-5 text-[#B07A8C] mt-0.5" />
                <div className="text-sm text-[#333] leading-relaxed">
                  4101 Five Forks Trickum Rd SW<br />Suite 200, Lilburn, GA 30047
                </div>
              </div>
              <div className="flex items-start gap-3 mb-4">
                <Clock className="h-5 w-5 text-[#B07A8C] mt-0.5" />
                <div className="text-sm text-[#333]">Open daily · Closes 9:30 PM</div>
              </div>
              <div className="flex items-start gap-3 mb-6">
                <Phone className="h-5 w-5 text-[#B07A8C] mt-0.5" />
                <a href="tel:+14702754539" className="text-sm text-[#333] hover:underline" data-testid="home-phone-link">
                  (470) 275-4539
                </a>
              </div>
              <Link
                to="/visit"
                data-testid="home-visit-cta"
                className="inline-flex items-center gap-2 bg-[#333] text-[#FDFBF7] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#5C5046] transition-all"
              >
                Get directions <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
