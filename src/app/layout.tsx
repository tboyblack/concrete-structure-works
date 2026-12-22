import type { Metadata } from "next";
import "./globals.css";
import TopTrustBar from "@/components/TopTrustBar";
import Navbar from "@/components/Navbar";
import StickyMobileCta from "@/components/StickyMobileCta";
import Footer from "@/components/Footer";
import { company } from "@/data/company";
import JSONLdSchema from "@/components/JsonLdSchema";
import { SpeedInsights } from "@vercel/speed-insights/next"


export const metadata: Metadata = {
  title: `${company.name} | Fast Concrete Repairs, Driveways & Overlays in Broward & Palm Beach`,
  description: `Licensed Florida Building Contractor (${company.licenseNumber}). Same-day & next-day concrete crack repair, trip-hazard grinding, AC pads, resurfacing, and driveways starting at $${company.minimumPrice}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <JSONLdSchema />
        <SpeedInsights />
        <TopTrustBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyMobileCta />
      </body>
    </html>
  );
}
