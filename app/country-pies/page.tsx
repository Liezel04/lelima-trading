"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLivePrices } from "@/lib/useLivePrices";

type PieItem = {
  name: string;
  price: string;
  tag: string;
  category: string;
  image: string;
  desc: string;
};

// Featured bulk box shown centered above the individual pie grid
const COUNTRY_PIE_BOX: PieItem = {
  name: "Country Pie Box (12 Pies)",
  price: "R238",
  tag: "Bulk Box • 12 Pies",
  category: "country",
  image: "/Images/Country pie boxes.jpeg",
  desc: "Box of 12 already-baked Country Pies. Mix and match any flavours from the R21 Country Pies range as long as it adds up to 12 pies (excludes R27 Deluxe Pies).",
};

// Default baked pie catalog (prices sync dynamically with Supabase via useLivePrices)
const PIES: PieItem[] = [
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
  const [zoomItem, setZoomItem] = useState<PieItem | null>(null);
  const getPrice = useLivePrices("country");

  const visiblePies = PIES.filter((p) => filter === "all" || p.category === filter);
  const singleCountryPrice = getPrice("Pepper Steak Pie", "R21");
  const singleDeluxePrice = getPrice("Cheese Grillers", "R27");
  const liveBoxPrice = getPrice(COUNTRY_PIE_BOX.name, COUNTRY_PIE_BOX.price);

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
          { id: "country", label: `Country Pies (${singleCountryPrice})` },
          { id: "special", label: `Deluxe Pies (${singleDeluxePrice})` },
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
      {/* Centered Spotlight Card: Country Pie Box (12 Pies - Mix & Match) */}
      {(filter === "all" || filter === "country") && (
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl mx-auto mb-12 bg-[#fffdf9] rounded-3xl border-2 border-[#3b2316] shadow-xl hover:shadow-2xl hover:border-amber-600 transition overflow-hidden grid md:grid-cols-2"
        >
          <div
            onClick={() => setZoomItem(COUNTRY_PIE_BOX)}
            className="h-72 md:h-auto min-h-[280px] relative overflow-hidden bg-[#b57b45] border-b-2 md:border-b-0 md:border-r-2 border-[#3b2316] p-6 flex items-center justify-center cursor-zoom-in"
          >
            <span className="absolute top-3 left-3 z-10 bg-amber-600 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
              Box of 12 • Mix &amp; Match
            </span>
            <img
              src={COUNTRY_PIE_BOX.image}
              alt={COUNTRY_PIE_BOX.name}
              onError={(e) => {
                const img = e.currentTarget;
                if (img.src.endsWith(".jpeg")) img.src = img.src.replace(".jpeg", ".jpg");
                else if (img.src.endsWith(".jpg")) img.src = img.src.replace(".jpg", ".png");
              }}
              className="max-h-64 w-auto object-contain rounded-xl drop-shadow-[0_14px_16px_rgba(24,17,13,0.45)] hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
              <span className="text-xs font-extrabold text-amber-800 bg-amber-100 px-3.5 py-1 rounded-full">
                {COUNTRY_PIE_BOX.tag}
              </span>
              <span style={{ fontFamily: "var(--font-fraunces)" }} className="text-3xl font-extrabold text-orange-700">
                {liveBoxPrice}
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl sm:text-3xl font-extrabold text-[#3b1306] mb-2">
              {COUNTRY_PIE_BOX.name}
            </h2>
            <p className="text-[#5c3a21] text-base leading-relaxed">
              Box of 12 already-baked Country Pies. Mix and match any flavours from the{" "}
              <strong className="text-[#3b1306]">{singleCountryPrice} Country Pies</strong> range as long as it adds up to 12 pies{" "}
              <span className="text-orange-800 font-semibold">(excludes {singleDeluxePrice} Deluxe Pies)</span>.
            </p>
          </div>
        </motion.article>
      )}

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
                  else if (img.src.endsWith(".jpeg")) img.src = img.src.replace(".jpeg", ".jpg");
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
