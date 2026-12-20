import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone, Camera, CheckCircle2, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { services } from "@/data/services";
import { company, getSmsHref } from "@/data/company";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} in Broward & Palm Beach | ${company.name}`,
    description: `${service.summary} Starting at $${service.startingPrice}. Licensed FL Building Contractor (${company.licenseNumber}).`,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return notFound();

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <Link href="/#services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to All Concrete Services
      </Link>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
            {service.badge}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900">
            Starting at ${service.startingPrice} • {service.turnaround}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">{service.title}</h1>
        <p className="mt-3 text-slate-600 text-base sm:text-lg">{service.summary}</p>

        <div className="mt-6 space-y-2.5">
          {service.bullets.map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-slate-800 text-sm sm:text-base">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 p-5 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-extrabold text-lg">Get a Same-Day Price for {service.shortTitle}</p>
            <p className="text-xs sm:text-sm text-slate-300">
              Text us 2 photos of the area or call live for immediate scheduling.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 w-full sm:w-auto">
            <a
              href={`tel:${company.phoneRaw}`}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-amber-500 text-slate-950 font-extrabold text-sm"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <a
              href={getSmsHref(`Hi, I'd like a quote for ${service.title}. Here are my photos and city:`)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-emerald-600 text-white font-bold text-sm"
            >
              <Camera className="w-4 h-4" /> Text Photos
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
