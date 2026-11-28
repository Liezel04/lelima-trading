"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLivePrices } from "@/lib/useLivePrices";

interface PhotoView {
  label: string;
  src: string;
}

interface OrnamentItem {
  name: string;
  price: string;
  deal: string;
  category: "sculpted" | "animals" | "vehicles" | "pots";
  views: PhotoView[];
  desc: string;
}

// Default handcrafted cement ornaments and classic pots catalog (prices sync via useLivePrices)
const ORNAMENTS: OrnamentItem[] = [
  {
    name: "Unpainted Grey Cement Ornaments (Full Range)",
    price: "R30",
    deal: "4 for R100",
    category: "sculpted",
    views: [
      { label: "Full Collection", src: "/Images/ornaments-grey-batch.jpeg" },
    ],
    desc: "Natural raw grey hand-cast cement planters across all animal, fairy, rose & vehicle designs — R30 each or 4 for R100.",
  },
  {
    name: "Cupped Hands Planter (White Painted)",
    price: "R45",
    deal: "White Painted",
    category: "sculpted",
    views: [
      { label: "Front View", src: "/Images/ornament-hands.jpeg" },
      { label: "Side View", src: "/Images/ornament-hands-2.jpeg" },
    ],
    desc: "Artistic open cupped-hands cement planter finished in crisp white — R45 each.",
  },
  {
    name: "Classic Vintage Bakkie Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "vehicles",
    views: [
      { label: "Front View", src: "/Images/ornament-bakkie.jpeg" },
      { label: "Side View", src: "/Images/ornament-bakkie-2.jpeg" },
    ],
    desc: "Hand-cast vintage pickup truck planter with open flatbed for succulents or flowers.",
  },
  {
    name: "Vintage Roadster Car Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "vehicles",
    views: [
      { label: "Front View", src: "/Images/ornament-roadster.jpeg" },
      { label: "Side View", src: "/Images/ornament-roadster-2.jpeg" },
    ],
    desc: "Detailed classic open-top roadster cement planter — great as is or custom-painted.",
  },
  {
    name: "Motorcycle & Sidecar Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "vehicles",
    views: [
      { label: "Front View", src: "/Images/ornament-sidecar.jpeg" },
      { label: "Side View", src: "/Images/ornament-sidecar-2.jpeg" },
    ],
    desc: "Sculpted vintage motorbike with sidecar planter for patios and garden beds.",
  },
  {
    name: "Fairy Tree Trunk Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "sculpted",
    views: [
      { label: "Front View", src: "/Images/ornament-fairy-trunk.jpeg" },
      { label: "Side View", src: "/Images/ornament-fairy-trunk-2.jpeg" },
      { label: "Painted Idea", src: "/Images/ornament-fairy-trunk-idea.jpeg" },
    ],
    desc: "Enchanted hollow tree-trunk cement planter with fairy cottage details.",
  },
  {
    name: "Woodland Fairy Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "sculpted",
    views: [
      { label: "Front View", src: "/Images/ornament-woodland-fairy.jpeg" },
      { label: "Side View", src: "/Images/ornament-woodland-fairy-2.jpeg" },
      { label: "Painted Idea", src: "/Images/ornament-woodland-fairy-idea.jpeg" },
    ],
    desc: "Whimsical woodland fairy sculpture & planter for shady garden corners.",
  },
  {
    name: "Gnome Boot Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "sculpted",
    views: [
      { label: "Front View", src: "/Images/ornament-gnome-boot.jpeg" },
      { label: "Side View", src: "/Images/ornament-gnome-boot-2.jpeg" },
    ],
    desc: "Playful sculpted gnome garden boot pot — ideal for small herbs or cacti.",
  },
  {
    name: "Sculpted Lady Head Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "sculpted",
    views: [
      { label: "Front View", src: "/Images/ornament-lady.jpeg" },
      { label: "Side View", src: "/Images/ornament-lady-2.jpeg" },
      { label: "Painted Idea", src: "/Images/ornament-lady-idea.jpeg" },
    ],
    desc: "Elegant sculpted face planter that looks like flowing hair once planted with trailing succulents.",
  },
  {
    name: "Blooming Rose Pot Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "sculpted",
    views: [
      { label: "Front View", src: "/Images/ornament-rose.jpeg" },
      { label: "Side View", src: "/Images/ornament-rose-2.jpeg" },
      { label: "Painted Idea", src: "/Images/ornament-rose-idea.jpeg" },
    ],
    desc: "Textured rose-petal cement pot — stunning in crisp white or painted vibrant red/pink.",
  },
  {
    name: "Garden Frog Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "animals",
    views: [
      { label: "Front View", src: "/Images/ornament-frog.jpeg" },
      { label: "Side View", src: "/Images/ornament-frog-2.jpeg" },
      { label: "Painted Idea", src: "/Images/ornament-frog-idea.jpeg" },
    ],
    desc: "Cheerful sculpted cement frog ornament & mini planter for ponds and flowerbeds.",
  },
  {
    name: "Garden Tortoise Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "animals",
    views: [
      { label: "Front View", src: "/Images/ornament-tortoise.jpeg" },
      { label: "Side View", src: "/Images/ornament-tortoise-2.jpeg" },
      { label: "Painted Idea", src: "/Images/ornament-tortoise-idea.jpeg" },
    ],
    desc: "Sturdy sculpted tortoise shell planter — all-weather cement built to last.",
  },
  {
    name: "Baby Hippo Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "animals",
    views: [
      { label: "Front View", src: "/Images/ornament-hippo.jpeg" },
      { label: "Side View", src: "/Images/ornament-hippo-2.jpeg" },
    ],
    desc: "Adorable hand-cast cement hippo planter for patios and garden pathways.",
  },
  {
    name: "Wise Owl Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "animals",
    views: [
      { label: "Front View", src: "/Images/ornament-owl.jpeg" },
      { label: "Side View", src: "/Images/ornament-owl-2.jpeg" },
    ],
    desc: "Detailed feather-textured owl cement pot for porches and garden walls.",
  },
  {
    name: "Cute Panda Bear Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "animals",
    views: [
      { label: "Front View", src: "/Images/ornament-panda.jpeg" },
      { label: "Side View", src: "/Images/ornament-panda-2.jpeg" },
      { label: "Painted Idea", src: "/Images/ornament-panda-idea.jpeg" },
    ],
    desc: "Playful panda cement planter — easy and fun to paint black & white at home.",
  },
  {
    name: "Sitting Cat Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "animals",
    views: [
      { label: "Front View", src: "/Images/ornament-sitting-cat.jpeg" },
      { label: "Side View", src: "/Images/ornament-sitting-cat-2.jpeg" },
      { label: "Painted Idea", src: "/Images/ornament-sitting-cat-idea.jpeg" },
    ],
    desc: "Charming sitting kitty cement planter for cat lovers and sunny windowsills.",
  },
  {
    name: "Sleeping Cat Planter (White Painted)",
    price: "R40",
    deal: "3 for R100",
    category: "animals",
    views: [
      { label: "Front View", src: "/Images/ornament-sleeping-cat.jpeg" },
      { label: "Side View", src: "/Images/ornament-sleeping-cat-2.jpeg" },
      { label: "Painted Idea", src: "/Images/ornament-sleeping-cat-idea.jpeg" },
    ],
    desc: "Curled-up sleeping cat cement ornament & succulent planter.",
  },
  {
    name: "Small Classic Cement Pot (6cm x 6cm)",
    price: "R10",
    deal: "6cm x 6cm • Unpainted",
    category: "pots",
    views: [
      { label: "6cm x 6cm Pot", src: "/Images/pot-small.jpeg" },
    ],
    desc: "Compact 6cm x 6cm unpainted cement plant pot — ideal for mini succulents, cacti & table favours.",
  },
  {
    name: "Medium Classic Cement Pot (8cm x 8cm)",
    price: "R15",
    deal: "8cm x 8cm • Unpainted",
    category: "pots",
    views: [
      { label: "8cm x 8cm Pot", src: "/Images/pot-medium.jpeg" },
    ],
    desc: "Medium 8cm x 8cm unpainted cement plant pot — sturdy rimmed design for herbs and indoor plants.",
  },
  {
    name: "Large Classic Cement Pot (11cm x 11cm)",
    price: "R20",
    deal: "11cm x 11cm • Unpainted",
    category: "pots",
    views: [
      { label: "11cm x 11cm Pot", src: "/Images/pot-large.jpeg" },
    ],
    desc: "Large 11cm x 11cm unpainted cement plant pot — heavy-duty sculpted pot for bigger succulents & flowers.",
  },
];

export default function OrnamentsPage() {
  const [filter, setFilter] = useState("all");
  const [selectedViewIdx, setSelectedViewIdx] = useState<Record<string, number>>({});
  const [zoomImg, setZoomImg] = useState<{ src: string; title: string } | null>(null);
  const getPrice = useLivePrices("ornaments");

  const visibleItems = ORNAMENTS.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      {/* Page header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-block text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-100 border border-emerald-700/30 px-4 py-1.5 rounded-full mb-3">
          Handmade in Klerksdorp • DIY Paint &amp; Plant
        </span>
        <h1
          style={{ fontFamily: "var(--font-fraunces)" }}
          className="text-4xl sm:text-5xl font-extrabold text-[#3b1306] mb-3"
        >
          Handcrafted Cement Ornaments &amp; Planters
        </h1>
        <p className="text-lg text-[#5c3a21]">
          Unpainted classic pots from <strong>R10</strong> to <strong>R20</strong>, raw grey ornaments at{" "}
          <strong>R30 (4 for R100)</strong>, and white painted designs at <strong>R40–R45 (3 for R100)</strong>. Switch between{" "}
          <strong>Front</strong>, <strong>Side</strong>, and <strong>Painted Idea</strong> photos on every card!
        </p>
      </div>

      {/* Category filter buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {[
          { id: "all", label: "All 20 Designs" },
          { id: "animals", label: "Animal Planters" },
          { id: "sculpted", label: "Grey Range, Fairies & Sculpted" },
          { id: "vehicles", label: "Vintage Cars & Bakkies" },
          { id: "pots", label: "Classic Cement Pots (R10–R20)" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-5 py-2.5 rounded-full font-extrabold text-sm sm:text-base transition cursor-pointer ${
              filter === tab.id
                ? "bg-emerald-700 text-white shadow-md"
                : "bg-white text-[#2c1208] border border-emerald-700/30 hover:bg-emerald-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Ornaments card grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {visibleItems.map((item, idx) => {
          const activeIdx = selectedViewIdx[item.name] ?? 0;
          const activeView = item.views[activeIdx] || item.views[0];
          const livePrice = getPrice(item.name, item.price);

          return (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
              className="bg-white rounded-3xl border border-emerald-700/20 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition overflow-hidden flex flex-col"
            >
              {/* Active angle preview image */}
              <div
                onClick={() =>
                  setZoomImg({
                    src: activeView.src,
                    title: `${item.name} (${activeView.label}) — ${livePrice}`,
                  })
                }
                className="h-72 relative overflow-hidden bg-emerald-50/70 p-4 flex items-center justify-center cursor-zoom-in"
              >
                <span className="absolute top-3 left-3 z-10 bg-emerald-700 text-white text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow">
                  {activeView.label.includes("Painted") ? "Painted Idea" : item.deal}
                </span>

                <img
                  src={activeView.src}
                  alt={`${item.name} - ${activeView.label}`}
                  className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.src.endsWith(".jpeg")) {
                      img.src = img.src.replace(".jpeg", ".jpg");
                    } else if (img.src.endsWith(".jpg")) {
                      img.src = img.src.replace(".jpg", ".png");
                    }
                  }}
                />
              </div>

              {/* Photo view switcher (Front, Side, Painted Idea) */}
              <div className="px-4 pt-3 flex flex-wrap gap-1.5 justify-center bg-emerald-50/40 pb-2 border-b border-emerald-700/10">
                {item.views.map((view, vIdx) => (
                  <button
                    key={view.src}
                    type="button"
                    onClick={() =>
                      setSelectedViewIdx((prev) => ({ ...prev, [item.name]: vIdx }))
                    }
                    className={`px-3 py-1 rounded-full text-xs font-extrabold transition cursor-pointer ${
                      activeIdx === vIdx
                        ? "bg-emerald-700 text-white shadow-xs"
                        : "bg-white text-emerald-900 border border-emerald-700/25 hover:bg-emerald-100"
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>

              {/* Product details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center gap-2 mb-2">
                    <span className="text-xs font-extrabold text-emerald-900 bg-emerald-100 px-3 py-1 rounded-full">
                      Hand-Cast Cement
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-fraunces)" }}
                      className="text-2xl font-extrabold text-orange-700"
                    >
                      {livePrice}
                    </span>
                  </div>
                  <h2
                    style={{ fontFamily: "var(--font-fraunces)" }}
                    className="text-xl font-extrabold text-[#3b1306] mb-1.5"
                  >
                    {item.name}
                  </h2>
                  <p className="text-[#5c3a21] text-base leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Full-screen image preview modal */}
      {zoomImg && (
        <div
          onClick={() => setZoomImg(null)}
          className="fixed inset-0 bg-[#1c0c05]/85 backdrop-blur-sm z-50 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full bg-[#fffaf3] rounded-3xl overflow-hidden border-2 border-emerald-700 shadow-2xl cursor-default"
          >
            <img
              src={zoomImg.src}
              alt={zoomImg.title}
              className="w-full max-h-[72vh] object-contain bg-[#1c0c05]"
            />
            <div className="p-4 px-6 flex justify-between items-center font-extrabold text-[#3b1306]">
              <span>{zoomImg.title}</span>
              <button
                onClick={() => setZoomImg(null)}
                className="bg-emerald-700 text-white px-4 py-1.5 rounded-full cursor-pointer"
              >
                Close ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
