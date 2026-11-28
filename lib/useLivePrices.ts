"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

// Fetches live product prices for a category from Supabase, falling back to static defaults
export function useLivePrices(category: string) {
  const [priceMap, setPriceMap] = useState<Record<string, string>>({});

  useEffect(() => {
    supabase
      .from("products")
      .select("name, price")
      .eq("category", category)
      .then(({ data }) => {
        if (!data) return;
        const map: Record<string, string> = {};
        data.forEach((row) => {
          map[row.name] = row.price;
        });
        setPriceMap(map);
      });
  }, [category]);

  return (name: string, fallbackPrice: string) => priceMap[name] ?? fallbackPrice;
}
