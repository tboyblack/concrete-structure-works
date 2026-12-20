import { ShieldCheck, Clock } from "lucide-react";
import { company } from "@/data/company";

export default function TopTrustBar() {
  return (
    <div className="bg-slate-900 text-white text-xs sm:text-sm py-2 px-4 border-b border-slate-800">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium text-amber-400">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>
            {company.licenseLabel} ({company.licenseNumber}) • Licensed & Insured
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-200">
          <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{company.responseGuarantee}</span>
        </div>
      </div>
    </div>
  );
}
