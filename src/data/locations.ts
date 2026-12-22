export interface LocationItem {
  slug: string;
  city: string;
  county: "Broward County" | "Palm Beach County" | "Miami-Dade County";
  nearbyAreas: string;
  localNote: string;
}

export const locations: LocationItem[] = [
  {
    slug: "tamarac",
    city: "Tamarac",
    county: "Broward County",
    nearbyAreas: "Woodmont, Kings Point, Mainlands, and Tamarac Lakes",
    localNote: "Rapid dispatch from our local Broward base for HOA sidewalk grinding, crack repairs, and driveway pours.",
  },
  {
    slug: "coral-springs",
    city: "Coral Springs",
    county: "Broward County",
    nearbyAreas: "Wyndham Lakes, Heron Bay, Eagle Trace, and Ramblewood",
    localNote: "Fast-turnaround pool deck resurfacing, root-damaged driveway panels, and code-compliant concrete repairs.",
  },
  {
    slug: "boca-raton",
    city: "Boca Raton",
    county: "Palm Beach County",
    nearbyAreas: "West Boca, Boca Del Mar, Mizner, and East Boca",
    localNote: "Licensed FL Building Contractor serving Boca Raton homeowners, HOAs, and real estate investors.",
  },
  {
    slug: "delray-beach",
    city: "Delray Beach",
    county: "Palm Beach County",
    nearbyAreas: "Atlantic Ave, Kings Point Delray, and Lake Ida",
    localNote: "Same-day photo quotes and clean execution for patios, walkways, AC pads, and driveway overlays.",
  },
  {
    slug: "west-palm-beach",
    city: "West Palm Beach",
    county: "Palm Beach County",
    nearbyAreas: "Downtown WPB, Flamingo Park, and Century Village",
    localNote: "Residential and commercial concrete cutting, flatwork, and fast repair dispatch across Palm Beach.",
  },
  {
    slug: "fort-lauderdale",
    city: "Fort Lauderdale",
    county: "Broward County",
    nearbyAreas: "Victoria Park, Coral Ridge, Wilton Manors, and Oakland Park",
    localNote: "Modern turf-strip driveways, structural slabs, and rapid concrete repairs across central Broward.",
  },
  {
    slug: "palm-beach-gardens",
    city: "Palm Beach Gardens",
    county: "Palm Beach County",  
    nearbyAreas: "Abacoa, PGA National, and Legacy Place",
    localNote: "Licensed concrete contractor serving Palm Beach Gardens and surrounding communities with fast service.",
  },
  {
    slug: "sunrise",
    city: "Sunrise",
    county: "Broward County", 
    nearbyAreas: "North Sunrise, Sunrise, and South Sunrise",
    localNote: "Fast concrete repairs and resurfacing for residential and commercial properties in Sunrise."
  },
  {
    slug: "miami-gardens",
    city: "Miami Gardens",
    county: "Miami-Dade County",  
    nearbyAreas: "North Miami Gardens, Miami Gardens, and South Miami Gardens",
    localNote: "Rapid concrete services for Miami Gardens residents, including driveways, patios, and walkways."
  },
  {
    slug: "north-miami-beach",
    city: "North Miami Beach",
    county: "Miami-Dade County",  
    nearbyAreas: "Golden Glades, North Miami Beach, and Sunny Isles",
    localNote: "Licensed concrete contractor providing fast service for North Miami Beach and surrounding areas."
  }
  
];
