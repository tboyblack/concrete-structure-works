import { company } from "@/data/company";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

export default function JsonLdSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: company.name,
    url: company.domain,
    telephone: company.phoneRaw,
    email: company.email,
    priceRange: "$$",
    description: `${company.licenseLabel} (${company.licenseNumber}) providing fast-dispatch concrete crack repair, trip-hazard grinding, AC pads, resurfacing, and driveways across Miami-Dade, Broward and Palm Beach counties.`,
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `${company.licenseLabel} (${company.licenseNumber})`,
    },
    areaServed: locations.map((loc) => ({
      "@type": "City",
      name: loc.city,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: loc.county,
      },
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Concrete Repair & Flatwork Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: service.startingPrice,
          priceCurrency: "USD",
        },
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
