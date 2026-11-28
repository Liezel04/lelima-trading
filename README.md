# Lelima Trading — Storefront & Live Price Management

A full-stack retail storefront and owner price-management web application built for **Lelima Trading** in Neserhof, Klerksdorp.

## Features
- **Product Catalog:** Dedicated browsing views for freshly baked Country & Deluxe Pies, Moja Pies, Frozen & Unbaked Pies, Extras (pizzas, samosas, milk lollies), and Handcrafted Cement Ornaments & Planters.
- **Live Price Synchronization:** Customer pages fetch current product pricing from **Supabase** in real time with automatic fallback defaults.
- **Owner Price Editor (`/admin`):** Authenticated admin dashboard with category filter tabs and search so store owners can update prices from any phone or desktop without touching code.
- **Direct Customer Actions:** One-tap phone call, WhatsApp ordering, and Google Maps directions for the Klerksdorp storefront.

## Tech Stack
- **Framework:** Next.js (App Router), React, TypeScript
- **Styling & Animation:** Tailwind CSS, Framer Motion
- **Backend & Auth:** Supabase (PostgreSQL & Email/Password Authentication)
- **Deployment:** Vercel

## Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Add your Supabase environment variables in `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
