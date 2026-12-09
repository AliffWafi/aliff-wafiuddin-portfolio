"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  Download,
  Plane,
  PlaneTakeoff,
  Radio,
  Server,
} from "lucide-react";
import { ITDomainId, PROFILE_DATA } from "@/data/portfolio";

interface HeroProps {
  activeDomain: ITDomainId;
  onSelectDomain: (domain: ITDomainId) => void;
}

export default function Hero({ activeDomain, onSelectDomain }: HeroProps) {
  const getDomainIcon = (domain: "software" | "cloud-ops" | "data-systems") => {
    switch (domain) {
      case "software":
        return <Code2 className="w-5 h-5 stroke-[2.5]" />;
      case "cloud-ops":
        return <Server className="w-5 h-5 stroke-[2.5]" />;
      case "data-systems":
        return <Database className="w-5 h-5 stroke-[2.5]" />;
    }
  };

  return (
    <section id="about" className="pt-8 pb-14 sm:pt-12 sm:pb-18">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Flight Status Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-[#2EE59D] brutal-border brutal-shadow-sm">
            <span className="w-3 h-3 bg-[#111111] animate-pulse" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider">
              {PROFILE_DATA.statusBadge}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-white brutal-border-sm brutal-shadow-sm font-mono text-xs font-bold uppercase">
            <PlaneTakeoff className="w-4 h-4 stroke-[2.5] text-[#FF6B6B]" />
            <span>DEP: {PROFILE_DATA.location}</span>
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Boarding Pass Card — Headline & Bio */}
          <div className="lg:col-span-7 brutal-card flex flex-col justify-between bg-white overflow-hidden">
            {/* Boarding Pass Top Header Strip */}
            <div className="px-6 sm:px-8 py-3.5 bg-[#111111] text-[#FFFDF7] flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-[#111111]">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase">
                <Plane className="w-4 h-4 text-[#FFD100] stroke-[2.5]" />
                <span>BOARDING PASS // {PROFILE_DATA.callsign}</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase">
                <span className="text-[#FFD100]">{PROFILE_DATA.airportCode}</span>
                <span>→</span>
                <span className="bg-[#2EE59D] text-[#111111] px-2 py-0.5">
                  YOUR IT TEAM
                </span>
              </div>
            </div>

            {/* Boarding Pass Pilot ID + Metadata Row */}
            <div className="px-6 sm:px-8 py-4 bg-[#FFFDF7] border-b-2 border-dashed border-[#111111] flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-20 sm:w-20 sm:h-24 shrink-0 brutal-border-sm brutal-shadow-sm overflow-hidden bg-[#111111]">
                  <Image
                    src={PROFILE_DATA.portraitUrl}
                    alt={`${PROFILE_DATA.name} crew ID portrait`}
                    fill
                    priority
                    sizes="80px"
                    className="object-cover object-[50%_18%]"
                  />
                </div>
                <div className="font-mono text-[11px] uppercase space-y-1">
                  <span className="inline-block bg-[#111111] text-[#FFFDF7] px-1.5 py-0.5 text-[10px] font-bold">
                    PILOT ID // VERIFIED
                  </span>
                  <span className="block font-bold text-sm sm:text-base leading-tight">
                    {PROFILE_DATA.name}
                  </span>
                  <span className="block text-[#111111]/75 font-bold">
                    CLASS: CS (HONS) • UITM
                  </span>
                </div>
              </div>

              <div className="font-mono text-[11px] uppercase sm:text-right">
                <span className="block text-[#111111]/60 font-bold">STATUS</span>
                <span className="inline-block font-bold text-xs sm:text-sm bg-[#FFD100] px-2 py-0.5 brutal-border-sm mt-1">
                  BOARDING
                </span>
              </div>
            </div>

            {/* Main Copy */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFD100] brutal-border-sm font-mono text-xs font-bold uppercase">
                  <Compass className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{PROFILE_DATA.tagline}</span>
                </div>

                <h1
                  className="text-3xl sm:text-5xl lg:text-[48px] font-bold uppercase leading-[1.08] tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  BRIDGING{" "}
                  <span className="bg-[#60A5FA] px-2 brutal-border-sm inline-block my-1">
                    SOFTWARE DEV
                  </span>
                  ,{" "}
                  <span className="bg-[#FF6B6B] px-2 brutal-border-sm inline-block my-1">
                    BUSINESS ANALYSIS
                  </span>{" "}
                  &amp;{" "}
                  <span className="bg-[#2EE59D] px-2 brutal-border-sm inline-block my-1">
                    AUTOMATION
                  </span>
                </h1>

                <div className="space-y-3 text-base sm:text-lg text-[#111111]/90 leading-relaxed font-medium">
                  {PROFILE_DATA.bioParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Primary CTAs */}
              <div className="pt-7 mt-7 border-t-[3px] border-[#111111] flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="px-5 py-3.5 bg-[#FFD100] font-mono text-xs sm:text-sm font-bold uppercase brutal-btn inline-flex items-center gap-2"
                >
                  <span>Explore Flight Manifest</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </a>

                <a
                  href={PROFILE_DATA.resumeUrl}
                  download="Aliff_Wafiuddin_Resume.pdf"
                  className="px-5 py-3.5 bg-white font-mono text-xs sm:text-sm font-bold uppercase brutal-btn inline-flex items-center gap-2 hover:bg-[#2EE59D]"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  <span>Resume PDF</span>
                </a>

                <a
                  href="#contact"
                  className="px-5 py-3.5 bg-[#111111] text-[#FFFDF7] font-mono text-xs sm:text-sm font-bold uppercase brutal-btn inline-flex items-center gap-2 hover:bg-[#60A5FA] hover:text-[#111111]"
                >
                  <Radio className="w-4 h-4 stroke-[2.5]" />
                  <span>Contact Tower</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Flight Telemetry Stats + Flight Plan Track Selector */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {/* 2x2 Quick Telemetry Stats Bento */}
            <div className="grid grid-cols-2 gap-4">
              {PROFILE_DATA.quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className={`${stat.bg} brutal-border brutal-shadow p-4 sm:p-5 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] font-bold uppercase px-1.5 py-0.5 bg-[#111111] text-[#FFFDF7]">
                      {stat.code}
                    </span>
                  </div>
                  <span
                    className="text-2xl sm:text-3xl font-bold tracking-tight uppercase leading-none"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {stat.value}
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase mt-2 leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Flight Plan Track Selector Card */}
            <div
              id="tracks"
              className="brutal-card p-6 bg-[#FFFDF7] flex-1 flex flex-col justify-between space-y-4"
            >
              <div className="flex items-center justify-between border-b-2 border-dashed border-[#111111] pb-3">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase bg-[#111111] text-[#FFFDF7] px-2 py-0.5">
                    FLIGHT PLAN // RECRUITER SHORTCUT
                  </span>
                  <h2
                    className="text-xl font-bold uppercase mt-1.5"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Hiring for a Specific IT Track?
                  </h2>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-medium text-[#111111]/80">
                Select a gate below to filter <strong>Skills</strong> and{" "}
                <strong>Projects</strong> for your open role:
              </p>

              <div className="space-y-3">
                {PROFILE_DATA.rolePitches.map((pitch) => {
                  const isSelected = activeDomain === pitch.domain;
                  return (
                    <button
                      key={pitch.domain}
                      type="button"
                      onClick={() => {
                        onSelectDomain(isSelected ? "all" : pitch.domain);
                        const el = document.getElementById("skills");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`w-full text-left p-3.5 brutal-btn-sm ${
                        isSelected
                          ? `${pitch.bg} ring-2 ring-[#111111]`
                          : "bg-white hover:bg-[#FFD100]/30"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`p-1.5 brutal-border-sm ${pitch.bg}`}
                          >
                            {getDomainIcon(pitch.domain)}
                          </span>
                          <div>
                            <span className="font-mono text-[10px] font-bold uppercase text-[#111111]/70 block leading-none">
                              {pitch.gate}
                            </span>
                            <span
                              className="font-bold text-sm sm:text-base uppercase leading-tight"
                              style={{ fontFamily: "var(--font-display)" }}
                            >
                              {pitch.title}
                            </span>
                          </div>
                        </div>
                        <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#111111] text-[#FFFDF7] shrink-0">
                          {isSelected ? "ACTIVE" : pitch.badge}
                        </span>
                      </div>

                      <ul className="mt-2.5 space-y-1">
                        {pitch.points.map((pt, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-1.5 text-xs font-medium text-[#111111]/90"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
