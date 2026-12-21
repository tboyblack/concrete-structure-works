'use client'


import Link from "next/link";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { Suspense } from "react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-12 pb-24 md:pb-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-slate-800 pb-8">
        <div>
          <h3 className="text-white font-extrabold text-lg">{company.name}</h3>
          <p className="text-sm text-slate-400 mt-2">
            Fast-dispatch residential & commercial concrete repairs, overlays, cutting, and flatwork across South Florida.
          </p>
          <p className="text-sm font-semibold text-amber-400 mt-3">
            {company.licenseLabel}: {company.licenseNumber}
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Zelle • Credit Cards • Check Accepted
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
            Concrete Services
          </h4>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-amber-400 transition">
                  {s.title} (From ${s.startingPrice})
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">
            Miami-Dade, Broward & Palm Beach Areas
          </h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {locations.map((loc) => (
              <li key={loc.slug}>
                <Link href={`/areas/${loc.slug}`} className="hover:text-amber-400 transition">
                  {loc.city}, FL
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-6 text-xs text-slate-500 flex flex-wrap justify-between gap-2">
        <Suspense fallback={<span>Loading time…</span>}>
        <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
        </Suspense>
        <span>Call or Text Anytime: {company.phoneDisplay}</span>
      </div>
    </footer>
  );
}
