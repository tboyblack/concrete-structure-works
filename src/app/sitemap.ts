// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceUrls = services.map((s) => ({
    url: `${company.domain}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const locationUrls = locations.map((l) => ({
    url: `${company.domain}/areas/${l.slug}`,
    lastModified: new Date(),
  }));

  return [
    { url: company.domain, lastModified: new Date() },
    ...serviceUrls,
    ...locationUrls,
  ];
}
