export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  startingPrice: number;
  turnaround: string;
  badge: string;
  image: string;
  summary: string;
  bullets: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "concrete-crack-repair",
    title: "Concrete Crack & Spalling Repair",
    shortTitle: "Crack Repair",
    startingPrice: 250,
    turnaround: "Same-Day / 2–4 Hours",
    badge: "Fast Dispatch",
    image: "/images/crack-repair.jpg",
    summary:
      "Stop spreading driveway, sidewalk, and slab cracks before water and tree roots force a full replacement.",
    bullets: [
      "Diamond V-blade crack chasing and deep cleaning",
      "Industrial flexible polyurea and structural epoxy fillers",
      "Clean, flush finish ready for foot and vehicle traffic",
    ],
  },
  {
    slug: "sidewalk-trip-hazard-grinding",
    title: "Sidewalk & Trip-Hazard Grinding",
    shortTitle: "Trip-Hazard Grinding",
    startingPrice: 250,
    turnaround: "Same-Day / 1–3 Hours",
    badge: "HOA & Code Ready",
    image: "/images/grinding.jpg",
    summary:
      "Eliminate uneven concrete edges and city or HOA violation notices without tearing out entire walkway panels.",
    bullets: [
      "Precision diamond grinding for ADA-compliant slopes",
      "HEPA dust-controlled equipment for clean properties",
      "Ideal for HOAs, commercial storefronts, and homes",
    ],
  },
  {
    slug: "ac-unit-concrete-pads",
    title: "AC Condenser & Generator Concrete Pads",
    shortTitle: "AC & Generator Pads",
    startingPrice: 350,
    turnaround: "Next-Day Pour",
    badge: "Code Compliant",
    image: "/images/ac-pad.jpg",
    summary:
      "Heavy-duty, hurricane-rated poured concrete pads for HVAC units, pool equipment, and standby generators.",
    bullets: [
      "Formed and poured to South Florida wind-load specs",
      "Rebar/mesh reinforced with proper base compaction",
      "Fast turnaround for homeowners and HVAC contractors",
    ],
  },
  {
    slug: "concrete-resurfacing-overlays",
    title: "Driveway & Pool Deck Resurfacing",
    shortTitle: "Deck & Driveway Overlays",
    startingPrice: 1500,
    turnaround: "2–3 Days",
    badge: "Investor Favorite",
    image: "/images/concrete-surface.jpg",
    summary:
      "Transform cracked, faded driveways and pool decks for a fraction of full replacement cost—no demolition mess.",
    bullets: [
      "Mechanical diamond grinding for permanent bond",
      "Cool-touch knockdown pool deck textures & broom finishes",
      "High-ROI curb appeal upgrade for flips and homeowners",
    ],
  },
  {
    slug: "concrete-saw-cutting-removal",
    title: "Concrete Saw Cutting & Trenching",
    shortTitle: "Saw Cutting",
    startingPrice: 300,
    turnaround: "Same-Day / Next-Day",
    badge: "Clean Cuts",
    image: "/images/concrete-cutting.jpg",
    summary:
      "Surgical wet-saw cutting for plumbing trenches, driveway aprons, and selective slab removals.",
    bullets: [
      "Clean straight lines without vibrating or cracking nearby slabs",
      "Debris haul-off and concrete patch-back available",
      "Residential and commercial interior/exterior cutting",
    ],
  },
  {
    slug: "concrete-driveways-patios",
    title: "New Concrete Driveways, Patios & Slabs",
    shortTitle: "Driveways & Patios",
    startingPrice: 2500,
    turnaround: "2–4 Days",
    badge: "Full Tear-Out & Pour",
    image: "/images/driveway.jpg",
    summary:
      "Full tear-out, forming, rebar reinforcement, and clean broom or stamped concrete pours built for Florida weather.",
    bullets: [
      "Proper pitch and drainage so water never puddles",
      "Permitting handled under our FL State CBC license",
      "Broom, smooth, stamped, and modern turf-strip designs",
    ],
  },
];
