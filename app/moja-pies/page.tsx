"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLivePrices } from "@/lib/useLivePrices";

// Default Moja Pies and bulk box catalog (prices sync dynamically with Supabase via useLivePrices)
const MOJA_ITEMS = [
  {
    name: "Moja Pies (Individual)",
    price: "R9.50",
    tag: "Quick Snack Favourite",
    image: "/Images/moja-pies.jpeg",
    desc: "Budget-friendly, tasty Beef & Chicken snack pies at R9.50 each — ideal for school lunches and quick bites on the go.",
  },
  {
    name: "Moja Beef Pies — Full Box (50 Pies)",
    price: "R430",
    tag: "Bulk Value Box • 50 Pies",
    image: "/Images/moja-beef-box.jpeg",
    desc: "Full bulk box containing 50 savoury Beef Moja Pies (R430 per box) — stock up for events, tuckshops, or family meals.",
  },
  {
    name: "Moja Beef Pies — Half Box (25 Pies)",
    price: "R220",
    tag: "Half Box • 25 Pies",
    image: "/Images/moja-beef-half.jpeg",
    desc: "Convenient half box containing 25 Beef Moja Pies (R220 per half box) for home freezers or smaller gatherings.",
  },
  {
    name: "Moja Chicken Pies — Full Box (50 Pies)",
    price: "R430",
    tag: "Bulk Value Box • 50 Pies",
    image: "/Images/moja-chicken-box.jpeg",
    desc: "Full bulk box containing 50 tender Chicken Moja Pies (R430 per box) ready to heat and serve.",
  },
  {
    name: "Moja Chicken Pies — Half Box (25 Pies)",
    price: "R220",
    tag: "Half Box • 25 Pies",
    image: "/Images/moja-chicken-half.jpeg",
    desc: "Convenient half box containing 25 Chicken Moja Pies (R220 per half box) at great everyday value.",
  },
];

export default function MojaPiesPage() {
  const [zoomItem, setZoomItem] = useState<(typeof MOJA_ITEMS)[number] | null>(null);
  const getPrice = useLivePrices("moja");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Page header with live individual and bulk pricing */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block text-xs sm:text-sm font-extrabold uppercase tracking-wider text-orange-700 bg-orange-100 border border-orange-600/30 px-4 py-1.5 rounded-full mb-3">
          Budget-Friendly Favourites • {getPrice("Moja Pies (Individual)", "R9.50")} Each
        </span>
        <h1 style={{ fontFamily: "var(--font-fraunces)" }} className="text-4xl sm:text-5xl font-extrabold text-[#3b1306] mb-3">
          Moja Pies &amp; Bulk Boxes
        </h1>
        <p className="text-lg text-[#5c3a21]">
          Tap any photo below to view full-screen. Available individually ({getPrice("Moja Pies (Individual)", "R9.50")}), in half boxes of 25 ({getPrice("Moja Beef Pies — Half Box (25 Pies)", "R220")}), or full boxes of 50 ({getPrice("Moja Beef Pies — Full Box (50 Pies)", "R430")}).
        </p>
      </div>

      {/* Product card grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOJA_ITEMS.map((item, idx) => {
          const livePrice = getPrice(item.name, item.price);

          return (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.07 }}
              className="bg-[#fffdf9] rounded-3xl border-2 border-[#3b2316] shadow-lg hover:shadow-2xl hover:border-amber-600 hover:-translate-y-1.5 transition overflow-hidden flex flex-col"
            >
              <div
                onClick={() => setZoomItem(item)}
                className="h-72 relative overflow-hidden bg-[#b57b45] border-b-2 border-[#3b2316] p-5 flex items-center justify-center cursor-zoom-in"
              >
                <span className="absolute top-3 left-3 z-10 bg-orange-600 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
                  {item.tag}
                </span>
                <img
                  src={item.image}
                  alt={item.name}
                  className={`max-h-full max-w-full w-auto h-auto object-contain rounded-xl drop-shadow-[0_12px_14px_rgba(24,17,13,0.45)] hover:scale-105 transition-transform duration-500 ${
                    item.image === "/Images/moja-pies.jpeg"
                      ? "brightness-115 contrast-110 saturate-125"
                      : ""
                  }`}
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center gap-2 mb-2">
                  <span className="text-xs font-extrabold text-orange-800 bg-orange-100 px-3 py-1 rounded-full">Moja Pies</span>
                  <span style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl font-extrabold text-orange-700">{livePrice}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-fraunces)" }} className="text-xl font-extrabold text-[#3b1306] mb-1.5">{item.name}</h2>
                <p className="text-[#5c3a21] text-base leading-relaxed">{item.desc}</p>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Full-screen image preview modal */}
      {zoomItem && (
        <div
          onClick={() => setZoomItem(null)}
          className="fixed inset-0 bg-[#1c0c05]/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full bg-[#fffaf3] rounded-3xl overflow-hidden border-2 border-amber-600 shadow-2xl cursor-default"
          >
            <div className="bg-[#b57b45] p-6 flex items-center justify-center">
              <img
                src={zoomItem.image}
                alt={zoomItem.name}
                className={`w-full max-h-[68vh] object-contain rounded-xl drop-shadow-[0_16px_20px_rgba(24,17,13,0.5)] ${
                  zoomItem.image === "/Images/moja-pies.jpeg"
                    ? "brightness-115 contrast-110 saturate-125"
                    : ""
                }`}
              />
            </div>
            <div className="p-4 px-6 flex justify-between items-center font-extrabold text-[#3b1306] border-t-2 border-[#3b2316]">
              <span>{zoomItem.name} — {getPrice(zoomItem.name, zoomItem.price)}</span>
              <button onClick={() => setZoomItem(null)} className="bg-amber-600 text-white px-4 py-1.5 rounded-full cursor-pointer">
                Close ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
