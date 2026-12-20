export type GalleryCategory = "All" | "Crack Repair" | "Resurfacing" | "Driveways & Pads" | "Cutting";

export interface ProjectPhoto {
  id: string;
  title: string;
  city: string;
  category: Exclude<GalleryCategory, "All">;
  turnaround: string;
  beforeImage: string;
  afterImage: string;
  caption: string;
}

export const galleryPhotos: ProjectPhoto[] = [
  {
    id: "tamarac-crack-repair",
    title: "Driveway Structural Crack & Spall Repair",
    city: "Tamarac, FL",
    category: "Crack Repair",
    turnaround: "3 Hours",
    beforeImage: "/images/crack-repair-before.webp",
    afterImage: "/images/crack-repair-after.webp",
    caption: "Diamond-chased settling cracks filled with flexible polyurea and ground flush.",
  },
  {
    id: "boca-pool-deck-overlay",
    title: "Pool Deck Knockdown Resurfacing",
    city: "Boca Raton, FL",
    category: "Resurfacing",
    turnaround: "2 Days",
    beforeImage: "/images/pool-deck-before.webp",
    afterImage: "/images/pool-deck-after.webp",
    caption: "Diamond-ground worn deck and applied cool-touch knockdown acrylic overlay.",
  },
  {
    id: "coral-springs-ac-pad",
    title: "Hurricane-Rated AC Condenser Pad",
    city: "Coral Springs, FL",
    category: "Driveways & Pads",
    turnaround: "Next-Day",
    beforeImage: "/images/ac-pad-before.webp",
    afterImage: "/images/ac-pad-after.webp",
    caption: "Formed, rebar-reinforced, and poured to South Florida wind-load code.",
  },
  {
    id: "ft-lauderdale-saw-cut",
    title: "Clean Slab Trench Cut & Patch-Back",
    city: "Fort Lauderdale, FL",
    category: "Cutting",
    turnaround: "Same-Day",
    beforeImage: "/images/saw-cut-before.webp",
    afterImage: "/images/saw-cut-after.webp",
    caption: "Surgical wet-saw cut for plumbing access without cracking surrounding slab.",
  },
];
