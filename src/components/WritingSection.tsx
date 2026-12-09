import React from "react";
import Image from "next/image";
import {
  BookOpen,
  ExternalLink,
  Feather,
  Plane,
  Sparkles,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/portfolio";

export default function WritingSection() {
  const { writing, portraitUrl, name, callsign } = PROFILE_DATA;

  return (
    <section
      id="writing"
      className="py-16 sm:py-20 border-t-[3px] border-[#111111] bg-white/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFD100] brutal-border-sm brutal-shadow-sm font-mono text-xs font-bold uppercase">
            <Feather className="w-4 h-4 stroke-[2.5]" />
            <span>05 // IN-FLIGHT JOURNAL</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Beyond Code — Writing on Substack
          </h2>
          <p className="text-base text-[#111111]/80 max-w-2xl font-medium">
            When I step away from building software and testing systems, I write
            openly on <strong>Substack</strong> to share ideas, stories, and
            honest reflections straight out of my mind.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Substack In-Flight Magazine Feature Card */}
          <div className="lg:col-span-7 brutal-card flex flex-col justify-between overflow-hidden bg-white">
            {/* Top Ink Bar */}
            <div className="px-6 py-3 bg-[#111111] text-[#FFFDF7] border-b-[3px] border-[#111111] flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold uppercase">
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#FFD100]" />
                <span>{`IN-FLIGHT MAGAZINE // ${writing.platform.toUpperCase()}`}</span>
              </span>
              <span className="bg-[#FF6B6B] text-[#111111] px-2 py-0.5">
                {writing.handle}
              </span>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFFDF7] brutal-border-sm font-mono text-xs font-bold uppercase">
                  <Sparkles className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>OFF-DUTY HOBBY &amp; CREATIVE OUTLET</span>
                </div>

                <h3
                  className="text-2xl sm:text-3xl font-bold uppercase leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {writing.headline}
                </h3>

                <p className="text-base text-[#111111]/90 leading-relaxed font-medium">
                  {writing.description}
                </p>

                {/* Writing Themes Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {writing.topics.map((topic) => (
                    <div
                      key={topic.code}
                      className={`${topic.bg} p-4 brutal-border-sm brutal-shadow-sm flex flex-col justify-between space-y-2`}
                    >
                      <span className="font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 bg-[#111111] text-[#FFFDF7] w-fit">
                        {topic.code}
                      </span>
                      <div>
                        <h4
                          className="font-bold text-sm sm:text-base uppercase leading-snug"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {topic.title}
                        </h4>
                        <p className="text-xs font-medium text-[#111111]/90 mt-1 leading-relaxed">
                          {topic.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-6 border-t-2 border-dashed border-[#111111] flex flex-wrap items-center justify-between gap-4">
                <div className="font-mono text-xs font-bold uppercase text-[#111111]/75">
                  PUBLICATION URL:{" "}
                  <span className="text-[#111111] underline">
                    substack.com/@aliffwafi
                  </span>
                </div>

                <a
                  href={writing.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-[#FF6B6B] text-[#111111] font-mono text-xs sm:text-sm font-bold uppercase brutal-btn inline-flex items-center gap-2 hover:bg-[#FFD100]"
                >
                  <Feather className="w-4 h-4 stroke-[2.5]" />
                  <span>Read on Substack</span>
                  <ExternalLink className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Full Neo-Brutalist Portrait Frame */}
          <div className="lg:col-span-5 brutal-card overflow-hidden flex flex-col bg-white">
            <div className="px-5 py-3 bg-[#FFD100] border-b-[3px] border-[#111111] flex items-center justify-between font-mono text-xs font-bold uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Plane className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>CREW PORTRAIT</span>
              </span>
              <span className="bg-[#111111] text-[#FFFDF7] px-2 py-0.5">
                {callsign}
              </span>
            </div>

            <div className="relative flex-1 min-h-[380px] sm:min-h-[440px] bg-[#111111]">
              <Image
                src={portraitUrl}
                alt={`${name} — Computer Science graduate portrait`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-[50%_15%]"
              />
            </div>

            <div className="px-5 py-4 bg-[#FFFDF7] border-t-[3px] border-[#111111] flex items-center justify-between gap-3">
              <div>
                <p
                  className="font-bold text-base uppercase leading-none"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {name}
                </p>
                <p className="font-mono text-[11px] font-bold uppercase text-[#111111]/75 mt-1">
                  Builder • Analyst • Substack Writer
                </p>
              </div>
              <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-1 bg-[#2EE59D] brutal-border-sm shrink-0">
                UITM HONS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
