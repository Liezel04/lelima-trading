"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLivePrices } from "@/lib/useLivePrices";

// Default baked pie catalog (prices sync dynamically with Supabase via useLivePrices)
const PIES = [
  { name: "Pepper Steak Pie", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-pepper-steak.png", desc: "Real tender steak cubes in creamy pepper sauce inside golden flaky pastry." },
  { name: "Steak & Kidney Pie", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-steak-kidney.png", desc: "Traditional steak & kidney cubes slow-cooked in a rich savoury gravy." },
  { name: "Smokey Beef & Cheese Pie", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-smokey-beef-cheese.png", desc: "Beef pieces smoked with flavour mixed in a rich, creamy cheese sauce." },
  { name: "Chicken & Mushroom Pie", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-chicken-mushroom.png", desc: "Tender chicken cubes folded into a smooth, creamy mushroom sauce." },
  { name: "Chicken & Mayo Pie", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-chicken-mayo.png", desc: "Juicy shredded chicken folded in creamy mayonnaise inside flaky golden pastry." },
  { name: "Beef Curry Pie", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-beef-curry.png", desc: "Traditional Durban beef curry simmered with fresh vegetables and fragrant spices." },
  { name: "Beef & Onion Pie", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-beef-onion.png", desc: "Top quality seasoned beef mince cooked with sweet fresh onion." },
  { name: "Beef Sausage Roll", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-beef-sausage.png", desc: "Seasoned beef sausage wrapped in light, golden flaky puff pastry." },
  { name: "Chicken Sausage Roll", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-chicken-sausage.png", desc: "Savoury seasoned chicken sausage baked inside crisp golden pastry." },
  { name: "Cornish", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-cornish.png", desc: "Hearty beef mince, diced potato, and mixed vegetables in crisp pastry." },
  { name: "Spinach & Feta Pie", price: "R21", tag: "The Country Pie Co.", category: "country", image: "/Images/country-spinach-feta.png", desc: "Fresh green spinach folded with creamy feta cheese and light seasoning." },
  { name: "Cheese Grillers", price: "R27", tag: "Deluxe Pies", category: "special", image: "/Images/country-cheese-griller.png", desc: "Juicy smoked cheese grillers baked inside golden pastry." },
  { name: "Cheese Burger Pie", price: "R27", tag: "Deluxe Pies", category: "special", image: "/Images/country-cheeseburger.png", desc: "Hearty flame-grilled burger filling topped with rich melted cheddar cheese." },
];

export default function CountryPiesPage() {
  const [filter, setFilter] = useState("all");
  const [zoomItem, setZoomItem] = useState<(typeof PIES)[number] | null>(null);
  const getPrice = useLivePrices("country");

  const visiblePies = PIES.filter((p) => filter === "all" || p.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-block text-xs sm:text-sm font-extrabold uppercase tracking-wider text-orange-700 bg-amber-100 border border-amber-600/30 px-4 py-1.5 rounded-full mb-3">
          Already Baked • Heat &amp; Eat
        </span>
        <h1 style={{ fontFamily: "var(--font-fraunces)" }} className="text-4xl sm:text-5xl font-extrabold text-[#3b1306] mb-3">
          Country &amp; Deluxe Pies
        </h1>
        <p className="text-lg text-[#5c3a21]">
          Filter by range below or tap any pie picture to zoom in full-screen.
        </p>
      </div>

      {/* Category filter buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {[
          { id: "all", label: "All Baked Pies" },
          { id: "country", label: `Country Pies (${getPrice("Pepper Steak Pie", "R21")})` },
          { id: "special", label: `Deluxe Pies (${getPrice("Cheese Grillers", "R27")})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-5 py-2.5 rounded-full font-extrabold text-sm sm:text-base transition cursor-pointer ${
              filter === tab.id
                ? "bg-amber-600 text-white shadow-md"
                : "bg-white text-[#2c1208] border border-amber-600/30 hover:bg-amber-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Product grid (switches to a centered 2-column layout when filtering Deluxe Pies) */}
      <div
        className={
          visiblePies.length === 2
            ? "max-w-4xl mx-auto grid sm:grid-cols-2 gap-8"
            : "grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
        }
      >
        {visiblePies.map((pie, idx) => {
          const livePrice = getPrice(pie.name, pie.price);

          return (
            <motion.article
              key={pie.name}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.07 }}
              className="bg-[#fffdf9] rounded-3xl border-2 border-[#3b2316] shadow-lg hover:shadow-2xl hover:border-amber-600 hover:-translate-y-1.5 transition overflow-hidden flex flex-col"
            >
              <div
                onClick={() => setZoomItem(pie)}
                className="h-72 relative overflow-hidden bg-[#b57b45] border-b-2 border-[#3b2316] p-5 flex items-center justify-center cursor-zoom-in"
              >
                <span className="absolute top-3 left-3 z-10 bg-amber-600 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
                  Already Baked
                </span>
                <img
                  src={pie.image}
                  alt={pie.name}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.src.endsWith(".png")) img.src = img.src.replace(".png", ".jpeg");
                    else if (img.src.endsWith(".jpeg")) img.src = img.src.replace(".jpeg", ".jpg");
                  }}
                  className="max-h-full max-w-full w-auto h-auto object-contain drop-shadow-[0_12px_14px_rgba(24,17,13,0.45)] hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-center gap-2 mb-2">
                  <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-3 py-1 rounded-full">{pie.tag}</span>
                  <span style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl font-extrabold text-orange-700">{livePrice}</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-fraunces)" }} className="text-xl font-extrabold text-[#3b1306] mb-1.5">{pie.name}</h2>
                <p className="text-[#5c3a21] text-base leading-relaxed">{pie.desc}</p>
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
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src.endsWith(".png")) img.src = img.src.replace(".png", ".jpeg");
                }}
                className="w-full max-h-[68vh] object-contain drop-shadow-[0_16px_20px_rgba(24,17,13,0.5)]"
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
