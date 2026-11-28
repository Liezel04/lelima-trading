"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLivePrices } from "@/lib/useLivePrices";

// Default frozen 2-packs and bulk unbaked boxes (prices sync dynamically with Supabase via useLivePrices)
const FROZEN_ITEMS = [
  // Retail frozen 2-packs
  {
    name: "Frozen Pies — Full 2-Pack Range",
    price: "R30",
    tag: "Unbaked Frozen",
    badge: "2 Pies per Pack",
    image: "/Images/All Frozen Pies.jpeg",
    desc: "Convenient frozen 2-packs ready to bake golden and flaky straight from your home freezer.",
  },
  {
    name: "Pepper Steak (Frozen 2-Pack)",
    price: "R30",
    tag: "Unbaked Frozen",
    badge: "Frozen 2-Pack",
    image: "/Images/Pepper Steak.jpeg",
    desc: "Tender steak cubes in creamy pepper sauce — bake fresh at home whenever you're hungry.",
  },
  {
    name: "Steak & Kidney (Frozen 2-Pack)",
    price: "R30",
    tag: "Unbaked Frozen",
    badge: "Frozen 2-Pack",
    image: "/Images/Steak and Kidney.jpeg",
    desc: "Traditional steak & kidney cubes in rich gravy, frozen ready for your oven or air fryer.",
  },
  {
    name: "Beef & Onion (Frozen 2-Pack)",
    price: "R30",
    tag: "Unbaked Frozen",
    badge: "Frozen 2-Pack",
    image: "/Images/Beef and onion.jpeg",
    desc: "Seasoned beef mince cooked with sweet onion inside golden unbaked puff pastry.",
  },
  {
    name: "Chicken & Mayo (Frozen 2-Pack)",
    price: "R30",
    tag: "Unbaked Frozen",
    badge: "Frozen 2-Pack",
    image: "/Images/Chicken and mayo.jpeg",
    desc: "Juicy shredded chicken folded in creamy mayonnaise — bake fresh straight from frozen.",
  },
  {
    name: "Cornish Pasties (Frozen 2-Pack)",
    price: "R30",
    tag: "Unbaked Frozen",
    badge: "Frozen 2-Pack",
    image: "/Images/Cornish.jpeg",
    desc: "Hearty beef mince, diced potato, and mixed vegetables in unbaked puff pastry.",
  },
  {
    name: "Smokey Beef & Cheese (Frozen 2-Pack)",
    price: "R30",
    tag: "Unbaked Frozen",
    badge: "Frozen 2-Pack",
    image: "/Images/frozen-smokey-beef-cheese.jpeg",
    desc: "Smoked beef cubes in creamy cheese sauce — bake fresh at home whenever you're hungry.",
  },
  {
    name: "Large Beef Sausage Rolls (Frozen Pack)",
    price: "R30",
    tag: "Unbaked Frozen",
    badge: "Frozen Pack",
    image: "/Images/frozen-large-beef-sausage.jpeg",
    desc: "Generous seasoned beef sausage rolls ready for your oven or air fryer.",
  },

  // Bulk 40-pie unbaked boxes (single flavour per box)
  {
    name: "Bulk Frozen Pie Boxes — All Flavours",
    price: "R530",
    tag: "40 Pies per Box",
    badge: "Bulk Freezer Box",
    image: "/Images/boxes-all-frozen.jpeg",
    desc: "R530 for a bulk box of 40 unbaked pies. Single flavour per box only (no mixing flavours — you take the flavour labelled on the box).",
  },
  {
    name: "Pepper Steak — Bulk Frozen Box",
    price: "R530",
    tag: "40 Pies per Box",
    badge: "Bulk Box",
    image: "/Images/box-pepper-steak.jpeg",
    desc: "Bulk box of 40 unbaked Pepper Steak pies (R530). Single flavour per box only — no mixing flavours.",
  },
  {
    name: "Beef & Onion — Bulk Frozen Box",
    price: "R530",
    tag: "40 Pies per Box",
    badge: "Bulk Box",
    image: "/Images/box-beef-onion.jpeg",
    desc: "Bulk box of 40 unbaked Beef & Onion pies (R530). Single flavour per box only — no mixing flavours.",
  },
  {
    name: "Chicken & Mushroom — Bulk Frozen Box",
    price: "R530",
    tag: "40 Pies per Box",
    badge: "Bulk Box",
    image: "/Images/box-chicken-mushroom.jpeg",
    desc: "Bulk box of 40 unbaked Chicken & Mushroom pies (R530). Single flavour per box only — no mixing flavours.",
  },
  {
    name: "Cornish — Bulk Frozen Box",
    price: "R530",
    tag: "40 Pies per Box",
    badge: "Bulk Box",
    image: "/Images/box-cornish.jpeg",
    desc: "Bulk box of 40 unbaked Cornish pies (R530). Single flavour per box only — no mixing flavours.",
  },
  {
    name: "Smokey Beef & Cheese — Bulk Frozen Box",
    price: "R530",
    tag: "40 Pies per Box",
    badge: "Bulk Box",
    image: "/Images/box-smokey-beef-cheese.jpeg",
    desc: "Bulk box of 40 unbaked Smokey Beef & Cheese pies (R530). Single flavour per box only — no mixing flavours.",
  },
];

export default function FrozenPiesPage() {
  const [zoomImg, setZoomImg] = useState<{ src: string; title: string } | null>(null);
  const getPrice = useLivePrices("frozen");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Page header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block text-xs sm:text-sm font-extrabold uppercase tracking-wider text-sky-800 bg-sky-100 border border-sky-600/30 px-4 py-1.5 rounded-full mb-3">
          Stock Your Freezer • Bake Fresh at Home
        </span>
        <h1 style={{ fontFamily: "var(--font-fraunces)" }} className="text-4xl sm:text-5xl font-extrabold text-[#3b1306] mb-3">
          Frozen &amp; Unbaked Pies
        </h1>
        <p className="text-lg text-[#5c3a21]">
          R30 Frozen 2-Packs first, followed by bulk unbaked boxes and cocktail sausage rolls. Tap any photo to zoom in.
        </p>
      </div>

      {/* Product card grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {FROZEN_ITEMS.map((item, idx) => {
          const livePrice = getPrice(item.name, item.price);

          return (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.07 }}
              className="bg-white rounded-3xl border border-sky-600/20 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition overflow-hidden flex flex-col"
            >
              <div
                onClick={() => setZoomImg({ src: item.image, title: `${item.name} — ${livePrice}` })}
                className="h-72 relative overflow-hidden bg-sky-50/70 p-4 flex items-center justify-center cursor-zoom-in"
              >
                <span className="absolute top-3 left-3 z-10 bg-[#2c1208] text-amber-100 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
                  {item.badge}
                </span>
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center gap-2 mb-2">
                  <span className="text-xs font-extrabold text-sky-900 bg-sky-100 px-3 py-1 rounded-full">{item.tag}</span>
                  <span style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl font-extrabold text-orange-700">{livePrice}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-fraunces)" }} className="text-xl font-extrabold text-[#3b1306] mb-1.5">{item.name}</h2>
                <p className="text-[#5c3a21] text-base leading-relaxed">{item.desc}</p>
              </div>
            </motion.article>
          );
        })}

        {/* Split comparison card for raw vs. baked cocktail sausage rolls */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="bg-white rounded-3xl border border-sky-600/20 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition overflow-hidden flex flex-col"
        >
          <div className="h-72 relative overflow-hidden bg-sky-50/70 p-3 grid grid-cols-2 gap-2">
            <span className="absolute top-3 left-3 z-10 bg-[#2c1208] text-amber-100 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
              Party &amp; Platter Favourite
            </span>
            <img
              onClick={() => setZoomImg({ src: "/Images/cocktail-rolls-raw.jpeg", title: "Unbaked Cocktail Sausage Rolls (Raw Tray)" })}
              src="/Images/cocktail-rolls-raw.jpeg"
              alt="Unbaked Cocktail Sausage Rolls"
              className="w-full h-full object-cover rounded-xl cursor-zoom-in hover:scale-105 transition-transform duration-500"
            />
            <img
              onClick={() => setZoomImg({ src: "/Images/cocktail-rolls-baked.jpeg", title: "Baked Cocktail Sausage Rolls (Golden Result)" })}
              src="/Images/cocktail-rolls-baked.jpeg"
              alt="Baked Cocktail Sausage Rolls"
              className="w-full h-full object-cover rounded-xl cursor-zoom-in hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-center gap-2 mb-2">
              <span className="text-xs font-extrabold text-sky-900 bg-sky-100 px-3 py-1 rounded-full">12 Pack • 140 Box</span>
              <span style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl font-extrabold text-orange-700">
                {getPrice("Unbaked Cocktail Sausage Rolls", "R46 / R485")}
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-fraunces)" }} className="text-xl font-extrabold text-[#3b1306] mb-1.5">
              Unbaked Cocktail Sausage Rolls
            </h2>
            <p className="text-[#5c3a21] text-base leading-relaxed">
              R46 for a pack of 12, or R485 for a bulk box of 140! Sold unbaked (left) and bakes up golden and flaky (right) — ideal for parties, platters, and functions.
            </p>
          </div>
        </motion.article>
      </div>

      {/* Full-screen image preview modal */}
      {zoomImg && (
        <div
          onClick={() => setZoomImg(null)}
          className="fixed inset-0 bg-[#1c0c05]/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full bg-[#fffaf3] rounded-3xl overflow-hidden border-2 border-amber-600 shadow-2xl cursor-default"
          >
            <img src={zoomImg.src} alt={zoomImg.title} className="w-full max-h-[72vh] object-contain bg-[#1c0c05]" />
            <div className="p-4 px-6 flex justify-between items-center font-extrabold text-[#3b1306]">
              <span>{zoomImg.title}</span>
              <button onClick={() => setZoomImg(null)} className="bg-amber-600 text-white px-4 py-1.5 rounded-full cursor-pointer">
                Close ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
