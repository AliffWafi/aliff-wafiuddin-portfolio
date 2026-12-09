import React from "react";
import { ArrowUp, Plane } from "lucide-react";
import { PROFILE_DATA } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-[#111111] bg-[#111111] text-[#FFFDF7] mt-auto">
      {/* Neo-Brutalist Runway Hazard Strip */}
      <div className="h-3 w-full runway-hazard border-b-[3px] border-[#111111]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <span className="w-11 h-11 bg-[#FFD100] text-[#111111] border-2 border-[#FFFDF7] shadow-[3px_3px_0px_#2EE59D] flex items-center justify-center shrink-0">
            <Plane className="w-5 h-5 stroke-[2.5]" />
          </span>
          <div className="space-y-1">
            <p
              className="font-bold text-base sm:text-lg uppercase tracking-wide leading-none"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {`${PROFILE_DATA.name} // ${PROFILE_DATA.callsign}`}
            </p>
            <p className="font-mono text-xs text-[#FFFDF7]/80">
              {PROFILE_DATA.location} • Cleared for Software, BA, QA, Automation
              &amp; Data Roles
            </p>
          </div>
        </div>

        <a
          href="#about"
          className="px-5 py-2.5 bg-[#FFD100] text-[#111111] brutal-btn-dark font-mono text-xs font-bold uppercase inline-flex items-center gap-2 hover:bg-[#2EE59D]"
        >
          <span>Climb to Top</span>
          <ArrowUp className="w-4 h-4 stroke-[2.5]" />
        </a>
      </div>
    </footer>
  );
}
