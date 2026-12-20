import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone, Camera, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { company, getSmsHref } from "@/data/company";

export async function generateStaticParams() {
  return locations.map((loc) => ({ city: loc.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const loc = locations.find((l) => l.slug === city);
  if (!loc) return {};
  return {
    title: `Concrete Contractor in ${loc.city}, FL | Repairs, Driveways & Overlays`,
    description: `Fast concrete crack repair, sidewalk grinding, AC pads, and driveway resurfacing in ${loc.city}, ${loc.county}. Licensed FL Building Contractor (${company.licenseNumber}).`,
  };
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const loc = locations.find((l) => l.slug === city);
  if (!loc) return notFound();

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <Link href="/#areas" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-6">
        <ArrowLeft className="w-4 h-4" /> All Broward & Palm Beach Service Areas
      </Link>

      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
          {loc.county} • {company.licenseLabel}
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold mt-2">
          Concrete Repairs, Driveways & Resurfacing in {loc.city}, FL
        </h1>
        <p className="mt-3 text-slate-300 max-w-2xl">{loc.localNote}</p>
        <p className="mt-2 text-xs text-slate-400">
          Serving neighborhoods including: {loc.nearbyAreas}.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`tel:${company.phoneRaw}`}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-sm sm:text-base"
          >
            <Phone className="w-4 h-4" /> Call {company.phoneDisplay}
          </a>
          <a
            href={getSmsHref(`Hi, I'm in ${loc.city} and need a fast concrete quote. Here are photos:`)}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 text-white font-bold text-sm sm:text-base"
          >
            <Camera className="w-4 h-4" /> Text Photos for {loc.city} Quote
          </a>
        </div>
      </div>

      <h2 className="text-xl font-extrabold text-slate-900 mt-10 mb-4">
        Available Quick-Turn Services in {loc.city}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="bg-white p-4 rounded-xl border border-slate-200 hover:border-amber-400 transition"
          >
            <div className="flex justify-between items-center text-xs font-bold text-emerald-700 mb-1">
              <span>{s.turnaround}</span>
              <span>From ${s.startingPrice}</span>
            </div>
            <h3 className="font-bold text-slate-900">{s.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}
