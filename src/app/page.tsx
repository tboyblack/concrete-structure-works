import Link from "next/link";
import Image from "next/image";
import { Phone, Camera, CheckCircle2, ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { company, getSmsHref } from "@/data/company";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import HeroQuickQuote from "@/components/HeroQuickQuote"; 

export default function HomePage() {
  return (
    <div>
      {/* SPLIT HERO SECTION WITH REAL JOB PHOTO */}
      <section className="bg-slate-900 text-white py-10 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-bold mb-4">
              <span>Same-Day & Next-Day Concrete Dispatch • Starting at ${company.minimumPrice}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Fast Concrete Repairs, Resurfacing & Driveways in{" "}
              <span className="text-amber-400">Miami-Dade,Broward & Palm Beach</span>
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl">
              Tired of concrete contractors who never answer the phone? We answer live, give{" "}
              <strong className="text-white">same-day quotes from photos</strong>, and show up on schedule—backed by a{" "}
              <strong className="text-white">Florida State Certified Building Contractor license</strong>.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${company.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-base sm:text-md shadow-lg transition"
              >
                <Phone className="w-5 h-5" />
                Call Live: {company.phoneDisplay}
              </a>
              <a
                href={getSmsHref()}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base sm:text-md shadow-lg transition"
              >
                <Camera className="w-5 h-5" />
                Text 2 Photos for Instant Quote
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Small Jobs Welcome ($450 Minimum)
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Homeowners, HOAs, General Contractors & Investors
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Zelle, Cash App, Credit Cards & Checks Accepted
              </span>
            </div>
          </div>

          {/* HERO IMAGE CARD */}
          <div className="md:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700 shadow-2xl bg-slate-800 aspect-4/3">
              <Image
                src="/images/hero-crew-pour.jpg"
                alt="Concrete Structure Works crew finishing concrete in South Florida"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 inset-x-3 bg-slate-950/90 backdrop-blur px-4 py-2.5 rounded-xl border border-slate-700 flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                <div className="text-xs">
                  <p className="font-bold text-white">{company.licenseLabel}</p>
                  <p className="text-slate-300">{company.licenseNumber} • Insured & Local</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK-TURN SERVICES GRID WITH THUMBNAILS */}
      <section id="services" className="py-12 sm:py-16 px-4 max-w-6xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Get-In, Get-Out Concrete Services
          </h2>
          <p className="text-slate-600 mt-1">
            Transparent starting prices and fast scheduling across South Florida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.slug}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-video bg-slate-200">
                  <Image
                    src="/images/crack-repair.jpg"
                    alt={`${service.title} in Broward and Palm Beach`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 z-10 text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded bg-slate-950/85 text-amber-400">
                    {service.badge}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 text-xs font-extrabold px-2.5 py-1 rounded bg-emerald-600 text-white shadow">
                    From ${service.startingPrice}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-slate-900">{service.title}</h3>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    Turnaround: {service.turnaround}
                  </p>
                  <p className="text-sm text-slate-600 mt-2.5">{service.summary}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <Link
                  href={`/services/${service.slug}`}
                  className="text-sm font-bold text-slate-900 hover:text-amber-600 inline-flex items-center gap-1"
                >
                  Details <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getSmsHref(
                    `Hi, I need a quote for ${service.shortTitle} (starts at $${service.startingPrice}). My city is:`
                  )}
                  className="text-xs font-bold px-3.5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                >
                  Text Photo Quote
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FILTERABLE BEFORE & AFTER GALLERY */}
      {/* <BeforeAfterGallery /> */}

      {/* SERVICE AREAS HUB */}
      <section id="areas" className="bg-white border-t border-slate-200 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-extrabold text-slate-900">
            Same-Day Dispatch Across Miami-Dade, Broward & Palm Beach
          </h2>
          <p className="text-slate-600 mt-1 mb-6">
            Select your city for local service details and rapid scheduling.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/areas/${loc.slug}`}
                className="p-4 rounded-xl border border-slate-200 hover:border-amber-400 bg-slate-50 hover:bg-amber-50/40 transition flex items-start gap-3"
              >
                <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-slate-900">
                    {loc.city}, FL <span className="text-xs font-normal text-slate-500">({loc.county})</span>
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">{loc.nearbyAreas}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
