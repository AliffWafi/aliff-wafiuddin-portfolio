import React from "react";
import { Plane } from "lucide-react";
import { RUNWAY_TICKER_ITEMS } from "@/data/portfolio";

export default function RunwayTicker() {
  const repeatedItems = [...RUNWAY_TICKER_ITEMS, ...RUNWAY_TICKER_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-y-[3px] border-[#111111] bg-[#111111] text-[#FFD100] py-3 select-none"
    >
      <div className="animate-runway-marquee flex items-center gap-8 whitespace-nowrap">
        {repeatedItems.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest"
          >
            <Plane className="w-4 h-4 stroke-[2.5] text-[#2EE59D]" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
