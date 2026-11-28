"use client";

export default function ContactPage() {
  return (
    <main className="contact-page max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-7">
      {/* Store contact overview, operating hours, and signboard preview */}
      <section className="rounded-3xl bg-gradient-to-br from-[#281c15] via-[#3b2316] to-[#6b341d] text-[#fdf8f2] p-6 sm:p-9 shadow-xl border border-amber-500/25 grid md:grid-cols-2 gap-6 items-start">
        <div className="space-y-4 pt-1">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Call Us or Visit Our Shop
          </h1>
          <p className="text-sm sm:text-base text-amber-100/85 leading-relaxed">
            Give us a call to check what&apos;s fresh out the oven, reserve bulk 12-pie boxes, or visit us directly at{" "}
            <strong className="text-amber-300">36 Jean Roux Street, Neserhof, Klerksdorp, Northwest</strong>.
          </p>
          <div className="pt-1 text-xs sm:text-sm text-amber-200/90 font-semibold">
            <p>Mon – Fri: 08:00 – 17:45 • Sat: 08:30 – 14:00 • Sun: Closed</p>
          </div>
        </div>

        {/* Storefront signboard photo with automatic image extension fallback */}
        <div className="rounded-2xl overflow-hidden border-2 border-amber-400/40 bg-[#18110d] h-56 sm:h-64 shadow-lg">
          <img
            src="/Images/shop-board.jpeg"
            alt="Lelima Trading Shop Signboard - 36 Jean Roux Street, Neserhof, Klerksdorp, NorthWest"
            className="w-full h-full object-cover"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.src.endsWith(".jpeg")) img.src = "/Images/shop-board.jpg";
              else if (img.src.endsWith(".jpg")) img.src = "/Images/shop-board.png";
            }}
          />
        </div>
      </section>

      {/* Two-column directory for phone/WhatsApp actions and Google Maps storefront link */}
      <section className="grid md:grid-cols-2 gap-7 items-start">
        {/* Direct call and WhatsApp action buttons */}
        <div className="bg-[#fffbf5] rounded-3xl p-6 sm:p-7 shadow-lg border border-amber-900/15 space-y-5">
          <div className="space-y-2">
            <span className="inline-block bg-amber-100 text-amber-900 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
              LELIMA TRADING • NESERHOF, KLERKSDORP, NORTHWEST
            </span>
            <h2 className="text-2xl font-extrabold text-[#1c140f]">
              Shop Address &amp; Numbers
            </h2>
            <p className="text-sm font-semibold text-stone-700">
              36 Jean Roux Street, Neserhof, Klerksdorp, Northwest
            </p>
            <p className="text-sm font-semibold text-stone-700">
              Facebook: <span className="text-amber-800 font-bold">Lelima Trading</span>
            </p>
          </div>

          <div className="space-y-2.5">
            <a
              href="tel:0827531585"
              className="block w-full text-center bg-[#281c15] hover:bg-[#3b2316] text-amber-300 border border-amber-500/40 font-extrabold text-sm py-3 rounded-xl shadow transition"
            >
              Call Leon — 082 753 1585
            </a>

            <a
              href="tel:0823530360"
              className="block w-full text-center bg-[#281c15] hover:bg-[#3b2316] text-amber-300 border border-amber-500/40 font-extrabold text-sm py-3 rounded-xl shadow transition"
            >
              Call Magda — 082 353 0360
            </a>

            <a
              href="tel:0766147037"
              className="block w-full text-center bg-[#281c15] hover:bg-[#3b2316] text-amber-300 border border-amber-500/40 font-extrabold text-sm py-3 rounded-xl shadow transition"
            >
              Call Shop / Work — 076 614 7037
            </a>

            {/* Direct WhatsApp chat links */}
            <div className="pt-0.5 grid sm:grid-cols-2 gap-2.5">
              <a
                href={"https://wa.me/" + "27823530360"}
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center bg-[#15803d] hover:bg-[#166534] text-white font-extrabold text-xs sm:text-sm py-3 px-3 rounded-xl shadow transition"
              >
                WhatsApp Magda
                <span className="block text-[11px] font-semibold opacity-90">082 353 0360</span>
              </a>

              <a
                href={"https://wa.me/" + "27766147037"}
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center bg-[#15803d] hover:bg-[#166534] text-white font-extrabold text-xs sm:text-sm py-3 px-3 rounded-xl shadow transition"
              >
                WhatsApp Shop
                <span className="block text-[11px] font-semibold opacity-90">076 614 7037</span>
              </a>
            </div>
          </div>
        </div>

        {/* Storefront exterior photo linking to Google Maps directions */}
        <a
          href="https://maps.google.com/?q=36+Jean+Roux+Street+Neserhof+Klerksdorp+Northwest"
          target="_blank"
          rel="noreferrer"
          title="Click to open 36 Jean Roux Street, Neserhof, Klerksdorp, North West in Google Maps"
          className="group relative bg-[#18110d] rounded-3xl overflow-hidden shadow-lg border-2 border-amber-500/30 hover:border-amber-400 transition block min-h-[540px] cursor-pointer"
        >
          <img
            src="/Images/shop-building.jpeg"
            alt="Lelima Trading Shop Building at 36 Jean Roux Street, Neserhof, Klerksdorp, Northwest"
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.src.endsWith(".jpeg")) img.src = "/Images/shop-building.jpg";
              else if (img.src.endsWith(".jpg")) img.src = "/Images/shop-building.png";
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/35 flex flex-col justify-start p-5">
            <div className="inline-flex items-center gap-2 self-start bg-[#18110d]/90 backdrop-blur-md text-amber-300 border border-amber-400/40 text-xs font-extrabold px-3.5 py-2 rounded-full shadow">
              36 Jean Roux St, Neserhof, Klerksdorp, Northwest
            </div>
          </div>
        </a>
      </section>
    </main>
  );
}
