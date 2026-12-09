import React from "react";
import {
  CheckSquare,
  ExternalLink,
  PlaneTakeoff,
  PlayCircle,
  Video,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/portfolio";

export default function MeetMeSection() {
  const { introVideo } = PROFILE_DATA;

  return (
    <section
      id="meet-me"
      className="py-16 sm:py-20 bg-white/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C084FC] brutal-border-sm brutal-shadow-sm font-mono text-xs font-bold uppercase">
            <Video className="w-4 h-4 stroke-[2.5]" />
            <span>01 // PRE-FLIGHT BRIEFING</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Meet the Pilot — Video Introduction
          </h2>
          <p className="text-base text-[#111111]/80 max-w-2xl font-medium">
            {introVideo.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Video Player Frame */}
          <div className="lg:col-span-8 brutal-card overflow-hidden">
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#111111] text-[#FFFDF7] border-b-[3px] border-[#111111]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-[#FF6B6B] border border-[#FFFDF7]" />
                <span className="w-3 h-3 bg-[#FFD100] border border-[#FFFDF7]" />
                <span className="w-3 h-3 bg-[#2EE59D] border border-[#FFFDF7]" />
              </div>
              <span className="font-mono text-xs font-bold uppercase truncate flex items-center gap-2">
                <PlaneTakeoff className="w-3.5 h-3.5 text-[#FFD100]" />
                <span>IN-FLIGHT BRIEFING // YOUTUBE</span>
              </span>
            </div>
            <div className="relative w-full aspect-video bg-[#111111]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube-nocookie.com/embed/${introVideo.youtubeId}?rel=0`}
                title={introVideo.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>

          {/* Side Info Card */}
          <div className="lg:col-span-4 space-y-5">
            <div className="p-6 bg-[#FFD100] brutal-border brutal-shadow space-y-4">
              <span className="font-mono text-xs font-bold uppercase bg-[#111111] text-[#FFFDF7] px-2 py-0.5 inline-block">
                FLIGHT CREW INTRO
              </span>
              <h3
                className="text-xl font-bold uppercase leading-snug"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Get to Know the Person Behind the Resume
              </h3>
              <ul className="space-y-2.5 text-sm font-bold">
                <li className="flex items-start gap-2">
                  <CheckSquare className="w-4 h-4 stroke-[2.5] shrink-0 mt-0.5" />
                  <span>My background &amp; CS journey at UiTM</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckSquare className="w-4 h-4 stroke-[2.5] shrink-0 mt-0.5" />
                  <span>Industry experience at AmBank &amp; Panasonic</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckSquare className="w-4 h-4 stroke-[2.5] shrink-0 mt-0.5" />
                  <span>How I communicate &amp; approach problems</span>
                </li>
              </ul>
            </div>

            <a
              href={introVideo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full px-5 py-3.5 bg-white font-mono text-xs sm:text-sm font-bold uppercase brutal-btn inline-flex items-center justify-center gap-2 hover:bg-[#FF6B6B]"
            >
              <PlayCircle className="w-4 h-4 stroke-[2.5]" />
              <span>Watch on YouTube</span>
              <ExternalLink className="w-4 h-4 stroke-[2.5]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
