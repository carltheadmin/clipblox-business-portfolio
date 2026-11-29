"use client";

import React, { useState } from "react";
import { CheckCircle2, Layers, Share2, FileCheck2 } from "lucide-react";

const SCHEMATIC_STAGES = [
  {
    id: "input",
    code: "STAGE 01",
    label: "BRAND SOURCE & BRIEF",
    title: "Promotional Assets & Campaign Objectives",
    description:
      "Approved brand footage, promotional materials, target messaging, and platform requirements are structured into a creator-ready operational brief.",
    specs: ["Approved Brand Footage", "Content Guidelines", "Target Platforms"],
  },
  {
    id: "engine",
    code: "STAGE 02",
    label: "CLIPBLOX CAMPAIGN ENGINE",
    title: "Creator Coordination & Submission Workflow",
    description:
      "ClipBlox coordinates creators from our 2,700+ member community network, distributes instructions, collects published links, and reviews submissions.",
    specs: [
      "Creator Recruitment & Onboarding",
      "Guideline Compliance Check",
      "Dashboard Link Intake",
    ],
  },
  {
    id: "output",
    code: "STAGE 03",
    label: "SHORT-FORM DISTRIBUTION",
    title: "Multi-Platform Vertical Video Publishing",
    description:
      "Creators produce and publish short-form promotional clips and UGC across major social platforms with organized activity tracking and reporting.",
    specs: ["TikTok", "Instagram Reels", "YouTube Shorts"],
  },
] as const;

export function DistributionSchematic() {
  const [activeStage, setActiveStage] = useState<number>(1);

  return (
    <div className="border border-[#242426] bg-[#141414] relative overflow-hidden">
      {/* Top Technical Header */}
      <div className="px-5 py-3.5 border-b border-[#242426] bg-[#0A0A0A] flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 bg-[#D71920] inline-block" />
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white">
            DISTRIBUTION ARCHITECTURE // SYSTEM SCHEMATIC
          </span>
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#71717A]">
          REV 2026.1
        </span>
      </div>

      {/* Main Architectural Flow Canvas */}
      <div className="p-5 sm:p-6 bg-editorial-subgrid space-y-4">
        {/* Stage 01: Brand Input Node */}
        <button
          type="button"
          onClick={() => setActiveStage(0)}
          className={`w-full text-left p-4 border transition-colors ${
            activeStage === 0
              ? "border-[#D71920] bg-[#1C1C1F]"
              : "border-[#242426] bg-[#0A0A0A] hover:border-[#71717A]"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#D71920]">
              01 // INPUT LAYER
            </span>
            <Layers className="w-4 h-4 text-[#A1A1AA]" />
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
            <span className="font-display font-bold text-sm text-white">
              Brand Assets &amp; Campaign Brief
            </span>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 text-[10px] font-mono-tech bg-[#141414] border border-[#242426] text-[#A1A1AA]">
                SOURCE FOOTAGE
              </span>
              <span className="px-2 py-0.5 text-[10px] font-mono-tech bg-[#141414] border border-[#242426] text-[#A1A1AA]">
                GUIDELINES
              </span>
            </div>
          </div>
        </button>

        {/* Vertical Vector Connector 1 */}
        <div className="flex items-center justify-center py-0.5">
          <svg
            width="240"
            height="28"
            viewBox="0 0 240 28"
            fill="none"
            className="text-[#242426]"
            aria-hidden="true"
          >
            <line
              x1="120"
              y1="0"
              x2="120"
              y2="28"
              stroke="#D71920"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle cx="120" cy="14" r="3.5" fill="#D71920" />
          </svg>
        </div>

        {/* Stage 02: ClipBlox Operations Core */}
        <button
          type="button"
          onClick={() => setActiveStage(1)}
          className={`w-full text-left p-5 border transition-colors relative ${
            activeStage === 1
              ? "border-[#D71920] bg-[#1C1C1F]"
              : "border-[#242426] bg-[#0A0A0A] hover:border-[#71717A]"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#D71920]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white">
                02 // CLIPBLOX CAMPAIGN OPERATIONS HUB
              </span>
            </div>
            <FileCheck2 className="w-4 h-4 text-[#D71920]" />
          </div>

          <p className="mt-2 font-display font-bold text-base text-white">
            Creator Coordination, Submission Intake &amp; Review
          </p>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="p-2.5 bg-[#0A0A0A] border border-[#242426]">
              <span className="block font-mono-tech text-[10px] text-[#71717A] uppercase">
                NETWORK POOL
              </span>
              <span className="mt-0.5 block font-mono-tech text-xs font-semibold text-white">
                2,700+ Members
              </span>
            </div>
            <div className="p-2.5 bg-[#0A0A0A] border border-[#242426]">
              <span className="block font-mono-tech text-[10px] text-[#71717A] uppercase">
                WORKFLOW
              </span>
              <span className="mt-0.5 block font-mono-tech text-xs font-semibold text-white">
                Clipping &amp; UGC
              </span>
            </div>
            <div className="p-2.5 bg-[#0A0A0A] border border-[#242426]">
              <span className="block font-mono-tech text-[10px] text-[#71717A] uppercase">
                QUALITY CONTROL
              </span>
              <span className="mt-0.5 block font-mono-tech text-xs font-semibold text-white">
                Link Verification
              </span>
            </div>
          </div>
        </button>

        {/* Branching Vector Connector 2 (1 to 3 Channels) */}
        <div className="flex items-center justify-center">
          <svg
            width="100%"
            height="36"
            viewBox="0 0 360 36"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M180 0 V18 M60 18 H300 M60 18 V36 M180 18 V36 M300 18 V36"
              stroke="#242426"
              strokeWidth="1.5"
            />
            <path
              d="M180 0 V18 M60 18 H300"
              stroke="#D71920"
              strokeWidth="1.5"
              strokeOpacity="0.8"
            />
            <circle cx="180" cy="18" r="3" fill="#D71920" />
            <circle cx="60" cy="32" r="2.5" fill="#FFFFFF" />
            <circle cx="180" cy="32" r="2.5" fill="#FFFFFF" />
            <circle cx="300" cy="32" r="2.5" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Stage 03: Multi-Platform Output Nodes */}
        <div
          onClick={() => setActiveStage(2)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setActiveStage(2);
          }}
          className={`p-4 border transition-colors cursor-pointer ${
            activeStage === 2
              ? "border-[#D71920] bg-[#1C1C1F]"
              : "border-[#242426] bg-[#0A0A0A] hover:border-[#71717A]"
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#D71920]">
              03 // SHORT-FORM CONTENT DISTRIBUTION CHANNELS
            </span>
            <Share2 className="w-4 h-4 text-[#A1A1AA]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              {
                platform: "TikTok",
                format: "Vertical 9:16 Clips",
                role: "Creator-Led Reach",
              },
              {
                platform: "Instagram Reels",
                format: "Short-Form Reels",
                role: "Social Discovery",
              },
              {
                platform: "YouTube Shorts",
                format: "Shorts Feed",
                role: "Cross-Platform Visibility",
              },
            ].map((item) => (
              <div
                key={item.platform}
                className="p-3 bg-[#141414] border border-[#242426] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-xs text-white">
                    {item.platform}
                  </span>
                  <span className="w-1.5 h-1.5 bg-[#D71920]" />
                </div>
                <span className="mt-2 font-mono-tech text-[10px] text-[#A1A1AA]">
                  {item.format}
                </span>
                <span className="mt-0.5 font-mono-tech text-[10px] text-[#71717A]">
                  {item.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Inspection Drawer */}
      <div className="p-5 border-t border-[#242426] bg-[#0A0A0A]">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#D71920]">
            {SCHEMATIC_STAGES[activeStage].code} —{" "}
            {SCHEMATIC_STAGES[activeStage].label}
          </span>
          <div className="flex items-center gap-1">
            {SCHEMATIC_STAGES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStage(idx)}
                className={`px-2 py-0.5 font-mono-tech text-[10px] border transition-colors ${
                  activeStage === idx
                    ? "border-[#D71920] bg-[#D71920] text-white"
                    : "border-[#242426] bg-[#141414] text-[#A1A1AA] hover:text-white"
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-[#A1A1AA] leading-relaxed">
          {SCHEMATIC_STAGES[activeStage].description}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SCHEMATIC_STAGES[activeStage].specs.map((spec) => (
            <span
              key={spec}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-white bg-[#141414] border border-[#242426] px-2.5 py-1"
            >
              <CheckCircle2 className="w-3 h-3 text-[#D71920]" />
              <span>{spec}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
