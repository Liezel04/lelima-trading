"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// Primary site navigation links rendered inside the slide-out drawer
const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/country-pies", label: "Country & Deluxe Pies" },
  { href: "/moja-pies", label: "Moja Pies" },
  { href: "/frozen-pies", label: "Frozen & Unbaked Pies" },
  { href: "/extras", label: "Extras (Pizzas, Milk Lollies & Samosas)" },
  { href: "/ornaments", label: "Handcrafted Ornaments" },
  { href: "/contact", label: "Call / Visit Us" },
];

const MARQUEE_TEXT =
  "Welcome to Lelima Trading • 36 Jean Roux Street, Neserhof, Klerksdorp, Northwest • Freshly Baked Pies • Frozen Jumbos • Bulk Pie Boxes • Handcrafted Cement Ornaments & Planters";

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Top announcement ticker */}
      <div className="bg-gradient-to-r from-[#120c09] via-[#241811] to-[#120c09] text-amber-300 text-xs font-bold py-2.5 overflow-hidden border-b border-amber-500/25">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 36, ease: "linear" }}
          className="flex w-max whitespace-nowrap"
        >
          <span className="pr-[55vw]">{MARQUEE_TEXT}</span>
          <span className="pr-[55vw]">{MARQUEE_TEXT}</span>
        </motion.div>
      </div>

      {/* Sticky navigation header */}
      <header className="sticky top-0 z-40 bg-[#18110d]/95 backdrop-blur-md border-b border-amber-500/25 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex justify-between items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 bg-[#281c15] hover:bg-[#33241b] pr-5 pl-2 py-1.5 rounded-full border border-amber-400/35 shadow-md hover:-translate-y-0.5 transition"
          >
            <img
              src="/Images/lelima-logo.jpeg"
              alt="Lelima Trading Logo"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-amber-400"
              onError={(e) => {
                const img = e.currentTarget;
                if (img.src.endsWith(".jpeg")) img.src = "/Images/lelima-logo.png";
                else if (img.src.endsWith(".png")) img.src = "/Images/lelima-logo.jpg";
              }}
            />
            <div>
              <span className="block text-lg sm:text-xl font-extrabold text-[#fdf8f2] tracking-tight leading-tight">
                Lelima <strong className="text-amber-400">Trading</strong>
              </span>
              <span className="block text-[11px] uppercase tracking-wider text-amber-200/75 font-semibold">
                Klerksdorp • Pies &amp; Frozen Goods
              </span>
            </div>
          </Link>

          {/* Hamburger button to open the mobile/desktop slide-out drawer */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open Navigation Menu"
            className="inline-flex flex-col items-center justify-center gap-1.5 bg-[#281c15] hover:bg-amber-500/20 border border-amber-400/40 rounded-full w-12 h-12 shadow-md hover:-translate-y-0.5 transition cursor-pointer"
          >
            <span className="w-5 h-0.5 bg-amber-400 rounded-full" />
            <span className="w-5 h-0.5 bg-amber-400 rounded-full" />
            <span className="w-5 h-0.5 bg-amber-400 rounded-full" />
          </button>
        </div>
      </header>

      {/* Slide-out navigation drawer and backdrop */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex justify-end"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-80 max-w-full bg-[#18110d] text-[#fdf8f2] h-full p-6 border-l border-amber-500/30 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-amber-500/20">
                  <span className="text-sm font-extrabold uppercase tracking-wider text-amber-400">
                    Lelima Menu
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="w-9 h-9 rounded-full bg-[#281c15] text-amber-300 font-bold hover:bg-red-900/40 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1.5">
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="px-4 py-3 rounded-xl text-sm font-bold text-[#fdf8f2] hover:bg-amber-500/15 hover:text-amber-300 border border-transparent hover:border-amber-500/25 transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-4 border-t border-amber-500/20 text-xs font-bold text-amber-300 space-y-1">
                <p>36 Jean Roux Street, Neserhof,</p>
                <p>Klerksdorp, Northwest</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

