"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Product = {
  id: number;
  category: string;
  name: string;
  price: string;
  tag: string | null;
};

// Admin filter tabs matching the product category keys in Supabase
const SECTIONS = [
  { id: "all", label: "All Products" },
  { id: "country", label: "Country & Deluxe Pies" },
  { id: "moja", label: "Moja Pies" },
  { id: "frozen", label: "Frozen & Unbaked Pies" },
  { id: "extras", label: "Extras (Pizza, Samosas, Lollies)" },
  { id: "ornaments", label: "Ornaments & Pots" },
];

export default function AdminPriceEditor() {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [dbError, setDbError] = useState("");
  const [loading, setLoading] = useState(true);

  const [products, setProducts] = useState<Product[]>([]);
  const [activeSection, setActiveSection] = useState("all");
  const [search, setSearch] = useState("");
  const [editedPrices, setEditedPrices] = useState<Record<number, string>>({});
  const [savedId, setSavedId] = useState<number | null>(null);

  // Fetch all product records ordered by display priority
  async function loadProducts() {
    setDbError("");
    const { data, error } = await supabase
      .from("products")
      .select("id, category, name, price, tag")
      .order("sort_order", { ascending: true });

    if (error) {
      setDbError(error.message);
      return;
    }

    if (data) {
      setProducts(data);
      const initialMap: Record<number, string> = {};
      data.forEach((p) => {
        initialMap[p.id] = p.price;
      });
      setEditedPrices(initialMap);
    }
  }

  // Restore active Supabase session on mount and subscribe to auth state changes
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
      if (data.session) loadProducts();
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      if (newSession) loadProducts();
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setAuthError("Wrong email or password. Please try again.");
    } else if (data.session) {
      setSession(data.session);
      loadProducts();
    }
  }

  // Persist updated price string for a single product row
  async function handleSavePrice(id: number) {
    const newPrice = editedPrices[id]?.trim();
    if (!newPrice) return;

    const { error } = await supabase
      .from("products")
      .update({ price: newPrice })
      .eq("id", id);

    if (error) {
      setDbError(error.message);
    } else {
      setSavedId(id);
      setTimeout(() => setSavedId(null), 2000);
    }
  }

  const filteredProducts = products.filter((item) => {
    const matchesSection = activeSection === "all" || item.category === activeSection;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesSection && matchesSearch;
  });

  if (loading) {
    return <div className="p-12 text-center font-bold text-[#3b1306]">Loading...</div>;
  }

  // Render owner login form when unauthenticated
  if (!session) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="bg-[#fffbf5] rounded-3xl p-8 border-2 border-[#3b2316] shadow-xl space-y-5">
          <div className="text-center space-y-1">
            <span className="inline-block bg-amber-100 text-amber-900 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
              Owner Access Only
            </span>
            <h1 style={{ fontFamily: "var(--font-fraunces)" }} className="text-3xl font-extrabold text-[#3b1306]">
              Lelima Price Editor
            </h1>
            <p className="text-sm text-[#5c3a21]">
              Sign in to update product prices on your website.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold uppercase text-[#3b1306] mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="lelimatrading@gmail.com"
                className="w-full px-4 py-3 rounded-xl border border-amber-900/25 bg-white text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase text-[#3b1306] mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl border border-amber-900/25 bg-white text-sm font-semibold"
              />
            </div>

            {authError && (
              <p className="text-xs font-bold text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-[#281c15] hover:bg-[#3b2316] text-amber-300 font-extrabold py-3.5 rounded-xl shadow cursor-pointer transition"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

    return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      {/* Authenticated admin header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#281c15] text-[#fdf8f2] p-6 rounded-3xl border border-amber-500/30 shadow-lg">
        <div>
          <h1 style={{ fontFamily: "var(--font-fraunces)" }} className="text-2xl sm:text-3xl font-extrabold text-white">
            Update Product Prices
          </h1>
          <p className="text-xs sm:text-sm text-amber-200/85">
            Pick a section below, type a new price, and tap Save — your website updates right away.
          </p>
        </div>
        <button
          onClick={() => supabase.auth.signOut()}
          className="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-400/40 text-xs font-extrabold px-4 py-2.5 rounded-xl cursor-pointer"
        >
          Sign Out
        </button>
      </div>

      {/* Category filter tabs */}
      <div className="flex flex-wrap gap-2">
        {SECTIONS.map((sec) => {
          const count =
            sec.id === "all"
              ? products.length
              : products.filter((p) => p.category === sec.id).length;

          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSection(sec.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                activeSection === sec.id
                  ? "bg-[#281c15] text-amber-300 shadow"
                  : "bg-[#fffbf5] text-[#3b1306] border border-amber-900/20 hover:bg-amber-100/60"
              }`}
            >
              {sec.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Live product search filter */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search any pie, box, pizza, or ornament..."
        className="w-full px-4 py-3 rounded-2xl border-2 border-[#3b2316]/20 bg-[#fffbf5] text-sm font-semibold text-[#3b1306]"
      />

      {dbError && (
        <div className="bg-red-50 border-2 border-red-300 text-red-800 p-4 rounded-2xl text-sm font-bold">
          Database message: {dbError}
        </div>
      )}

      {/* Editable product price rows */}
      <div className="space-y-3">
        {filteredProducts.map((item) => (
          <div
            key={item.id}
            className="bg-[#fffbf5] rounded-2xl p-4 sm:px-6 border-2 border-[#3b2316]/20 shadow-sm flex flex-wrap items-center justify-between gap-3"
          >
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
                {item.category}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-[#3b1306] mt-1">
                {item.name}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={editedPrices[item.id] ?? item.price}
                onChange={(e) =>
                  setEditedPrices((prev) => ({ ...prev, [item.id]: e.target.value }))
                }
                className="w-28 px-3 py-2 rounded-xl border-2 border-amber-900/25 bg-white text-center font-extrabold text-[#3b1306]"
              />
              <button
                onClick={() => handleSavePrice(item.id)}
                className={`px-4 py-2 rounded-xl font-extrabold text-sm text-white shadow cursor-pointer transition ${
                  savedId === item.id
                    ? "bg-emerald-600"
                    : "bg-[#281c15] hover:bg-[#3b2316] text-amber-300"
                }`}
              >
                {savedId === item.id ? "Saved ✓" : "Save"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
