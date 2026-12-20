"use client";

import { useState } from "react";
import { Camera } from "lucide-react";
import { galleryPhotos, type GalleryCategory } from "@/data/gallery";
import { getSmsHref } from "@/data/company";

const categories: GalleryCategory[] = [
  "All",
  "Crack Repair",
  "Resurfacing",
  "Driveways & Pads",
  "Cutting",
];

export default function BeforeAfterGallery() {
  const [activeTab, setActiveTab] = useState<GalleryCategory>("All");

  const filtered =
    activeTab === "All"
      ? galleryPhotos
      : galleryPhotos.filter((item) => item.category === activeTab);

  return (
    <section id="work" className="py-12 sm:py-16 px-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Recent South Florida Before & After Work
          </h2>
          <p className="text-slate-600 mt-1">
            Filter by project type to see real local turnarounds.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition ${
                activeTab === cat
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Before / After Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
          >
            <div className="grid grid-cols-2 gap-0.5 bg-slate-200">
              <div className="relative aspect-[4/3] bg-slate-800">
                <img
                  src={project.beforeImage}
                  alt={`Before: ${project.title} in ${project.city}`}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-slate-950/80 text-white text-[11px] font-bold uppercase">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/3] bg-slate-800">
                <img
                  src={project.afterImage}
                  alt={`After: ${project.title} in ${project.city}`}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-emerald-600 text-white text-[11px] font-bold uppercase">
                  After
                </span>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between gap-2 text-xs font-bold mb-1.5">
                <span className="text-amber-700">{project.city}</span>
                <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  Done in {project.turnaround}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{project.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{project.caption}</p>

              <a
                href={getSmsHref(
                  `Hi, I saw your "${project.title}" project and need a quote for something similar. My city is:`
                )}
                className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-emerald-700 hover:text-emerald-800"
              >
                <Camera className="w-4 h-4" />
                Text Us Photos for a Similar Quote →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
