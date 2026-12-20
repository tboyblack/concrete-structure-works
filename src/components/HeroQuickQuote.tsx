// src/components/HeroQuickQuote.tsx
import { Phone, Camera, CheckCircle2, ShieldCheck } from "lucide-react";
import { company, getSmsHref } from "@/data/company";

interface HeroProps {
  badge?: string;
  headline: React.ReactNode;
  subheadline: string;
  imageSrc?: string;
  imageAlt?: string;
  smsMessage?: string;
}

export default function HeroQuickQuote({
  badge = `Same-Day & Next-Day Concrete Dispatch • Starting at $${company.minimumPrice}`,
  headline,
  subheadline,
  imageSrc = "/images/hero-crew-pour.jpg",
  imageAlt = `${company.name} crew working in South Florida`,
  smsMessage,
}: HeroProps) {
  return (
    <section className="bg-[var(--brand-dark)] text-white py-14 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs sm:text-sm font-bold mb-5">
            <span>{badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            {headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {subheadline}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
            <a
              href={`tel:${company.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-extrabold text-base sm:text-lg shadow-lg transition"
            >
              <Phone className="w-5 h-5" />
              Call Live: {company.phoneDisplay}
            </a>
            <a
              href={getSmsHref(smsMessage)}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[var(--brand-accent)] hover:opacity-95 text-white font-bold text-base sm:text-lg shadow-lg transition"
            >
              <Camera className="w-5 h-5" />
              Text 2 Photos for Instant Quote
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Small Jobs Welcome (${company.minimumPrice} Min)
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Homeowners, HOAs, General Contractors & Investors
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Zelle, Cash App, Credit Cards & Checks Accepted
            </span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700 shadow-2xl bg-slate-800 aspect-[4/3]">
            <img src={imageSrc} alt={imageAlt} className="w-full h-full object-cover" />
            <div className="absolute bottom-3 inset-x-3 bg-slate-950/90 backdrop-blur px-4 py-2.5 rounded-xl border border-slate-700 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
              <div className="text-xs">
                <p className="font-bold text-white">{company.licenseLabel}</p>
                <p className="text-slate-300">{company.licenseNumber} • Licensed & Insured</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
