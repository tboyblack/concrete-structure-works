import Link from "next/link";
import { Phone, MessageSquare } from "lucide-react";
import { company, getSmsHref } from "@/data/company";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex flex-col">
          <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 leading-none">
            {company.name}
          </span>
          <span className="text-xs text-slate-500 font-medium mt-0.5">
            {company.serviceAreaHeadline}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-lg font-semibold text-slate-900">
          <Link href="/#services" className="hover:text-amber-800 transition">
            Services
          </Link>
          |
          <Link href="/#areas" className="hover:text-amber-800 transition">
            Service Areas
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={getSmsHref()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 text-slate-800 font-semibold text-sm hover:bg-slate-100 transition"
          >
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            Text Photo Quote
          </a>
          <a
            href={`tel:${company.phoneRaw}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm shadow-sm transition"
          >
            <Phone className="w-4 h-4" />
            <span>{company.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
