"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLivePrices } from "@/lib/useLivePrices";

export default function ExtrasPage() {
  const [zoomImg, setZoomImg] = useState<{ src: string; title: string } | null>(null);
  const getPrice = useLivePrices("extras");

  // Fetch live prices from Supabase with fallback defaults
  const pizzaPrice = getPrice("16cm Margherita Pizza", "R20");
  const samosaPrice = getPrice("Savoury Beef Samosas", "Enquire in Store");
  const lolliesPrice = getPrice("Creamy Milk Lollies (20 Pack)", "R60");
  const wingsPrice = getPrice("Hot Buffalo Wings (1kg)", "R66");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Page header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block text-xs sm:text-sm font-extrabold uppercase tracking-wider text-rose-800 bg-rose-100 border border-rose-600/30 px-4 py-1.5 rounded-full mb-3">
          Snacks, Sweet Treats &amp; Quick Meals
        </span>
        <h1 style={{ fontFamily: "var(--font-fraunces)" }} className="text-4xl sm:text-5xl font-extrabold text-[#3b1306] mb-3">
          Extras: Pizzas, Wings, Milk Lollies &amp; Samosas
        </h1>
        <p className="text-lg text-[#5c3a21]">
          Tap any picture to zoom in full-screen.
        </p>
      </div>

      {/* Product card grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* 16cm Margherita Pizza card */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="bg-[#fffdf9] rounded-3xl border-2 border-[#3b2316] shadow-lg hover:shadow-2xl hover:border-amber-600 hover:-translate-y-1.5 transition overflow-hidden flex flex-col"
        >
          <div
            onClick={() => setZoomImg({ src: "/Images/pizza-margherita-12.jpeg", title: `16cm Margherita Pizza — ${pizzaPrice}` })}
            className="h-72 relative overflow-hidden bg-[#b57b45] border-b-2 border-[#3b2316] p-5 flex items-center justify-center cursor-zoom-in"
          >
            <span className="absolute top-3 left-3 z-10 bg-amber-600 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
              Individually Wrapped
            </span>
            <img
              src="/Images/pizza-margherita-12.jpeg"
              alt="16cm Margherita Pizza"
              className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl drop-shadow-[0_12px_14px_rgba(24,17,13,0.45)] hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-center gap-2 mb-2">
              <span className="text-xs font-extrabold text-rose-900 bg-rose-100 px-3 py-1 rounded-full">12 in a Pack • 16cm Pizza</span>
              <span style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl font-extrabold text-orange-700">{pizzaPrice}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-fraunces)" }} className="text-xl font-extrabold text-[#3b1306] mb-1.5">
              16cm Margherita Pizza
            </h2>
            <p className="text-[#5c3a21] text-base leading-relaxed">
              Pack of 12 individually wrapped 16cm Margherita pizzas — ready to heat up in minutes for a quick lunch or dinner.
            </p>
          </div>
        </motion.article>

        {/* Savoury Beef Samosas card with raw/cooked comparison photos */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="bg-[#fffdf9] rounded-3xl border-2 border-[#3b2316] shadow-lg hover:shadow-2xl hover:border-amber-600 hover:-translate-y-1.5 transition overflow-hidden flex flex-col"
        >
          <div className="h-72 relative overflow-hidden bg-[#b57b45] border-b-2 border-[#3b2316] p-3.5 grid grid-cols-2 gap-2.5">
            <span className="absolute top-3 left-3 z-10 bg-[#2c1208] text-amber-100 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
              Unbaked Frozen
            </span>
            <img
              onClick={() => setZoomImg({ src: "/Images/samosas-raw.jpeg", title: "Unbaked Frozen Beef Samosas" })}
              src="/Images/samosas-raw.jpeg"
              alt="Unbaked Frozen Beef Samosas"
              className="w-full h-full object-cover rounded-xl shadow cursor-zoom-in hover:scale-105 transition-transform duration-500"
            />
            <img
              onClick={() => setZoomImg({ src: "/Images/samosas-cooked.jpeg", title: "Crispy Beef Samosas Serving Suggestion" })}
              src="/Images/samosas-cooked.jpeg"
              alt="Crispy Beef Samosas"
              className="w-full h-full object-cover rounded-xl shadow cursor-zoom-in hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-center gap-2 mb-2">
              <span className="text-xs font-extrabold text-rose-900 bg-rose-100 px-3 py-1 rounded-full">Frozen • Fry or Bake</span>
              <span style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl font-extrabold text-orange-700">{samosaPrice}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-fraunces)" }} className="text-xl font-extrabold text-[#3b1306] mb-1.5">
              Savoury Beef Samosas
            </h2>
            <p className="text-[#5c3a21] text-base leading-relaxed">
              Unbaked frozen spiced beef samosas — crisp up golden in a pan, air fryer, or oven. Ask in store for current pack pricing.
            </p>
          </div>
        </motion.article>

        {/* Creamy Milk Lollies 20-pack card with multi-photo collage */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="bg-[#fffdf9] rounded-3xl border-2 border-[#3b2316] shadow-lg hover:shadow-2xl hover:border-amber-600 hover:-translate-y-1.5 transition overflow-hidden flex flex-col"
        >
          <div className="h-72 relative overflow-hidden bg-[#b57b45] border-b-2 border-[#3b2316] p-3.5 grid grid-cols-2 gap-2">
            <span className="absolute top-3 left-3 z-10 bg-[#2c1208] text-amber-100 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
              20 Pack • 20cm x 4cm
            </span>
            <img
              onClick={() =>
                setZoomImg({
                  src: "/Images/milk-lollies-pack.jpeg",
                  title: `Milk Lollies Mixed Pack (20 x 20cm x 4cm) — ${lolliesPrice}`,
                })
              }
              src="/Images/milk-lollies-pack.jpeg"
              alt="Milk Lollies Assorted 20 Pack"
              onError={(e) => {
                const img = e.currentTarget;
                if (img.src.endsWith(".jpeg")) img.src = "/Images/milk-lollies-pack.jpg";
                else if (img.src.endsWith(".jpg")) img.src = "/Images/milk-lollies-pack.png";
              }}
              className="w-full h-full object-cover rounded-xl shadow cursor-zoom-in hover:scale-105 transition-transform duration-500"
            />
            <div className="grid grid-rows-2 gap-2 h-full">
              <img
                onClick={() =>
                  setZoomImg({
                    src: "/Images/milk-lollies-red.jpeg",
                    title: `Creamy Milk Lollies — Strawberry Flavour (20 Pack — ${lolliesPrice})`,
                  })
                }
                src="/Images/milk-lollies-red.jpeg"
                alt="Strawberry Milk Lollies"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src.endsWith(".jpeg")) img.src = "/Images/milk-lollies-red.jpg";
                  else if (img.src.endsWith(".jpg")) img.src = "/Images/milk-lollies-red.png";
                }}
                className="w-full h-full object-cover rounded-xl shadow cursor-zoom-in hover:scale-105 transition-transform duration-500"
              />
              <img
                onClick={() =>
                  setZoomImg({
                    src: "/Images/milk-lollies-yellow.jpeg",
                    title: `Creamy Milk Lollies — Mango / Banana Flavour (20 Pack — ${lolliesPrice})`,
                  })
                }
                src="/Images/milk-lollies-yellow.jpeg"
                alt="Yellow Milk Lollies"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src.endsWith(".jpeg")) img.src = "/Images/milk-lollies-yellow.jpg";
                  else if (img.src.endsWith(".jpg")) img.src = "/Images/milk-lollies-yellow.png";
                }}
                className="w-full h-full object-cover rounded-xl shadow cursor-zoom-in hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-center gap-2 mb-2">
              <span className="text-xs font-extrabold text-rose-900 bg-rose-100 px-3 py-1 rounded-full">20 in a Pack</span>
              <span style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl font-extrabold text-orange-700">{lolliesPrice}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-fraunces)" }} className="text-xl font-extrabold text-[#3b1306] mb-1.5">
              Creamy Milk Lollies (20 Pack)
            </h2>
            <p className="text-[#5c3a21] text-base leading-relaxed">
              Large 20cm x 4cm creamy frozen milk lollies — 20 lollies in a mixed flavour pack for {lolliesPrice}. Tap any photo above to view closer!
            </p>
          </div>
        </motion.article>

        {/* Hot Buffalo Wings 1kg card */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="bg-[#fffdf9] rounded-3xl border-2 border-[#3b2316] shadow-lg hover:shadow-2xl hover:border-amber-600 hover:-translate-y-1.5 transition overflow-hidden flex flex-col"
        >
          <div
            onClick={() =>
              setZoomImg({
                src: "/Images/hot-buffalo-wings.jpeg",
                title: `Hot Buffalo Wings (1kg) — ${wingsPrice}`,
              })
            }
            className="h-72 relative overflow-hidden bg-[#b57b45] border-b-2 border-[#3b2316] p-3.5 flex items-center justify-center cursor-zoom-in"
          >
            <span className="absolute top-3 left-3 z-10 bg-[#2c1208] text-amber-100 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
              1kg Pack • Raw &amp; Hot
            </span>
            <img
              src="/Images/hot-buffalo-wings.jpeg"
              alt="Hot Buffalo Wings 1kg"
              onError={(e) => {
                const img = e.currentTarget;
                if (img.src.endsWith(".png")) img.src = "/Images/hot-buffalo-wings.jpeg";
                else if (img.src.endsWith(".jpg")) img.src = "/Images/hot-buffalo-wings.jpeg";
              }}
              className="w-full h-full object-cover rounded-xl shadow cursor-zoom-in hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-center gap-2 mb-2">
              <span className="text-xs font-extrabold text-rose-900 bg-rose-100 px-3 py-1 rounded-full">1kg Value Pack</span>
              <span style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl font-extrabold text-orange-700">{wingsPrice}</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-fraunces)" }} className="text-xl font-extrabold text-[#3b1306] mb-1.5">
              Hot Buffalo Wings (1kg)
            </h2>
            <p className="text-[#5c3a21] text-base leading-relaxed">
              Crispy golden spiced hot buffalo chicken wings in a generous 1kg pack — ready to cook in the oven, air fryer, or deep fryer.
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
            <div className="bg-[#b57b45] p-6 flex items-center justify-center">
              <img src={zoomImg.src} alt={zoomImg.title} className="w-full max-h-[68vh] object-contain rounded-xl drop-shadow-lg" />
            </div>
            <div className="p-4 px-6 flex justify-between items-center font-extrabold text-[#3b1306] border-t-2 border-[#3b2316]">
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
