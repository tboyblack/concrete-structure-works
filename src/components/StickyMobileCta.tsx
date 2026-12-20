import { Phone, Camera } from "lucide-react";
import { company, getSmsHref } from "@/data/company";

export default function StickyMobileCta() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white border-t border-slate-200 p-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`tel:${company.phoneRaw}`}
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-amber-500 active:bg-amber-600 text-slate-950 font-extrabold text-sm"
        >
          <Phone className="w-4 h-4" />
          Call Live Now
        </a>
        <a
          href={getSmsHref()}
          className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-slate-900 active:bg-slate-800 text-white font-bold text-sm"
        >
          <Camera className="w-4 h-4 text-emerald-400" />
          Text Photo Quote
        </a>
      </div>
    </div>
  );
}
