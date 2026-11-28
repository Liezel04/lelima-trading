import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Display serif font for headings and product prices
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["700", "800"],
});

// Clean sans-serif font for body copy and navigation controls
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

// Default SEO title and meta description for the storefront
export const metadata: Metadata = {
  title: "Lelima Trading | Freshly Baked & Frozen Pies — Neserhof, Klerksdorp, Northwest",
  description:
    "Freshly baked Country Pies, Frozen 2-Packs, Bulk Pie Boxes, Moja Pies, Margherita Pizzas, and Handcrafted Cement Ornaments in Neserhof, Klerksdorp, Northwest.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#fffaf3] text-[#2c1208] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
