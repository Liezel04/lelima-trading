"use client";

import Link from "next/link";
import { motion } from "framer-motion";

// Top-level storefront category cards displayed on the home page
const CATEGORIES = [
  {
    href: "/country-pies",
    eyebrow: "Already Baked • Heat & Eat",
    title: "Country Pies",
    description:
      "Click anywhere on this card to browse all 13 freshly baked Country Pies and Deluxe Pies.",
    image: "/Images/All Pies.jpeg",
    alt: "Country & Gourmet Pies at Lelima Trading",
    theme: "from-amber-50 to-amber-100/90 border-amber-600/25",
    reverse: false,
  },
  {
    href: "/moja-pies",
    eyebrow: "Quick Snack Favourite • R9.50 Each",
    title: "Moja Pies",
    description:
      "Click anywhere on this card to see our budget-friendly Beef & Chicken Moja Pies and bulk Moja pie boxes.",
    image: "/Images/moja-pies.jpeg",
    alt: "Moja Pies at Lelima Trading",
    theme: "from-orange-50 to-orange-100/90 border-orange-600/25",
    reverse: true,
  },
  {
    href: "/frozen-pies",
    eyebrow: "Stock Your Freezer • Bake Fresh at Home",
    title: "Frozen & Unbaked Pies",
    description:
      "Click anywhere on this card to browse our Frozen 2-Packs, bulk unbaked pie boxes, and cocktail sausage rolls.",
    image: "/Images/All Frozen Pies.jpeg",
    alt: "Frozen & Unbaked Pies at Lelima Trading",
    theme: "from-sky-50 to-sky-100/90 border-sky-600/25",
    reverse: false,
  },
  {
    href: "/extras",
    eyebrow: "Snacks, Sweet Treats & Platters",
    title: "Extras: Pizzas, Milk Lollies & Samosas",
    description:
      "Click anywhere on this card to view our 16cm Margherita Pizzas, crispy Savoury Beef Samosas, and refreshing Creamy Milk Lollies.",
    image: "/Images/pizza-margherita-12.jpeg",
    alt: "Margherita Pizzas, Milk Lollies & Samosas",
    theme: "from-rose-50 to-rose-100/90 border-rose-600/25",
    reverse: true,
  },
  {
    href: "/ornaments",
    eyebrow: "Handmade in Klerksdorp • DIY Paint & Plant",
    title: "Want to See Our Handcrafted Cement Ornaments?",
    description:
      "Click anywhere on this card to browse all 20 sculpted cement animal, rose, fairy & vintage car planters plus classic plant pots.",
    image: "/Images/ornaments-grey-batch.jpeg",
    alt: "Handcrafted Cement Ornaments & Planters",
    theme: "from-emerald-50 to-emerald-100/90 border-emerald-700/25",
    reverse: false,
  },
];

export default function HomePage() {
  return (
    <div className="home-page max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Split hero section with brand introduction and store logo */}
      <section className="grid lg:grid-cols-12 gap-10 items-center mb-14">
        <motion.div
          initial={{ opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <span className="inline-block text-xs sm:text-sm font-extrabold uppercase tracking-wider text-orange-700 bg-amber-100/90 border border-amber-600/30 px-4 py-1.5 rounded-full mb-4">
            15+ Delicious Pie Flavours &amp; Quick Heat-and-Eat Meals
          </span>

          <h1
            style={{ fontFamily: "var(--font-fraunces)" }}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#3b1306] leading-[1.03] tracking-tight mb-4"
          >
            Lelima <span className="text-orange-700 italic">Trading</span>
          </h1>

          <h2
            style={{ fontFamily: "var(--font-fraunces)" }}
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#431407] leading-snug mb-4"
          >
            Golden Flaky Pies &amp; Ready-to-Heat Favourites
          </h2>

          <p className="text-lg text-[#5c3a21] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Grab freshly baked Country Pies ready to warm up, stock your freezer with our R30 2-pack frozen pies, or pick up bulk pie boxes, Moja Pies, and Margherita pizzas.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <motion.img
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            src="/Images/lelima-logo.jpeg"
            alt="Lelima Trading — Fresh Pies, Family Pride"
            className="w-72 h-72 sm:w-96 sm:h-96 rounded-full object-cover border-4 border-amber-600/45 shadow-2xl"
          />
        </motion.div>
      </section>

      {/* Full-card clickable category links with alternating image alignment */}
      <section className="flex flex-col gap-8">
        {CATEGORIES.map((cat, idx) => (
          <motion.div
            key={cat.href}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href={cat.href}
              className={`group grid md:grid-cols-12 items-center rounded-3xl overflow-hidden bg-gradient-to-br ${cat.theme} border-2 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 hover:border-amber-600 transition-all duration-300`}
            >
              {/* Product category preview image */}
              <div
                className={`md:col-span-6 h-64 sm:h-72 p-4 flex items-center justify-center bg-white/60 overflow-hidden ${
                  cat.reverse ? "md:order-2" : "md:order-1"
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="max-h-full max-w-full w-auto h-auto object-contain rounded-2xl drop-shadow-md group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Category summary and call to action */}
              <div
                className={`md:col-span-6 p-7 sm:p-10 text-center md:text-left ${
                  cat.reverse ? "md:order-1" : "md:order-2"
                }`}
              >
                <span className="inline-block text-xs sm:text-sm font-extrabold uppercase tracking-wider text-orange-700 bg-white/85 border border-amber-600/25 px-3.5 py-1 rounded-full mb-3">
                  {cat.eyebrow}
                </span>
                <h3
                  style={{ fontFamily: "var(--font-fraunces)" }}
                  className="text-2xl sm:text-4xl font-extrabold text-[#3b1306] leading-tight mb-3"
                >
                  {cat.title}
                </h3>
                <p className="text-base sm:text-lg text-[#4a2c18] leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
