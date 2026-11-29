import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  Shield,
  Users,
} from "lucide-react";
import { BRAND_INFO, FOUNDER_INFO } from "@/lib/clipblox-data";

export const metadata: Metadata = {
  title: "About ClipBlox",
  description:
    "Learn about ClipBlox, a creator clipping agency and campaign management network connecting brands with independent content creators across short-form platforms.",
};

const OUR_APPROACH_PILLARS = [
  {
    code: "01",
    title: "Clear campaign objectives",
    description:
      "Every campaign starts by defining the promotional focus, target platforms, asset usage permissions, and deliverable expectations.",
  },
  {
    code: "02",
    title: "Organized creator coordination",
    description:
      "We coordinate participating creators through structured communication hubs so campaign updates and resources remain centralized.",
  },
  {
    code: "03",
    title: "Structured content guidelines",
    description:
      "Creators receive clear formatting rules, editing instructions, required tags, and approved promotional footage before producing clips.",
  },
  {
    code: "04",
    title: "Consistent submission management",
    description:
      "Published video links are collected systematically and reviewed against campaign guidelines to maintain operational consistency.",
  },
  {
    code: "05",
    title: "Transparent campaign reporting",
    description:
      "Campaign activity, verified submissions, and available performance indicators are organized into clear documentation for brand partners.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* Page Hero */}
      <section className="border-b border-[#242426] bg-editorial-grid">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#141414] border border-[#242426]">
              <span className="w-2 h-2 bg-[#D71920] inline-block" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                AGENCY OVERVIEW // CREATOR CLIPPING &amp; CAMPAIGN NETWORK
              </span>
            </div>

            <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              ABOUT CLIPBLOX
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-white font-medium leading-relaxed">
              ClipBlox was built around a simple idea: brands can reach new
              audiences through the creativity and distribution power of
              independent content creators.
            </p>
          </div>
        </div>
      </section>

      {/* Core Agency Narrative & Mission Split */}
      <section className="border-b border-[#242426]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#242426] bg-[#141414] divide-y lg:divide-y-0 lg:divide-x divide-[#242426]">
            {/* Left 7 Cols: Editorial Copy */}
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920] block">
                01 // WHO WE ARE
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Creator Clipping Agency &amp; Campaign Management Network
              </h2>
              <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                ClipBlox was built around a simple idea: brands can reach new
                audiences through the creativity and distribution power of
                independent content creators.
              </p>
              <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                We work with brands and creators to organize promotional
                campaigns, coordinate content production, manage submissions,
                and monitor campaign activity across short-form social
                platforms.
              </p>
              <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                Our approach combines creator community coordination with
                structured campaign operations, helping brands turn promotional
                assets into distributed social content.
              </p>

              <div className="pt-6 border-t border-[#242426] grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-[#0A0A0A] border border-[#242426]">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                    PRIMARY FOCUS
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs font-semibold text-white">
                    Short-Form Distribution
                  </span>
                </div>
                <div className="p-4 bg-[#0A0A0A] border border-[#242426]">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                    CONTENT FORMATS
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs font-semibold text-white">
                    Clipping &amp; Creator UGC
                  </span>
                </div>
                <div className="p-4 bg-[#0A0A0A] border border-[#242426]">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                    PLATFORMS
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs font-semibold text-white">
                    TikTok, Reels &amp; Shorts
                  </span>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Our Mission & Community Scale */}
            <div className="lg:col-span-5 flex flex-col divide-y divide-[#242426] bg-[#0A0A0A]">
              {/* Our Mission */}
              <div className="p-8 sm:p-12">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                    02 // OUR MISSION
                  </span>
                  <Compass className="w-5 h-5 text-[#D71920]" />
                </div>
                <h3 className="mt-4 font-display font-bold text-2xl sm:text-3xl text-white leading-snug">
                  Make creator-powered content distribution more accessible,
                  organized, and effective for brands.
                </h3>
                <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
                  We bridge the operational gap between brand marketing teams
                  and independent short-form creators by establishing clear
                  guidelines, submission systems, and structured campaign
                  reporting.
                </p>
              </div>

              {/* Community Network Size */}
              <div className="p-8 sm:p-12 bg-[#141414]">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                    03 // COMMUNITY NETWORK
                  </span>
                  <Users className="w-5 h-5 text-[#D71920]" />
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-mono-tech font-bold text-4xl text-white">
                    {BRAND_INFO.communitySize}
                  </span>
                  <span className="font-mono-tech text-xs uppercase tracking-wider text-[#D71920]">
                    Community Members
                  </span>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {BRAND_INFO.communityNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach — 5 Pillars */}
      <section className="border-b border-[#242426] bg-[#0A0A0A]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#D71920] inline-block" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                OPERATIONAL PRINCIPLES
              </span>
            </div>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              OUR APPROACH
            </h2>
            <p className="mt-2 text-base text-[#A1A1AA]">
              Five foundational practices guide how ClipBlox structures and
              manages every creator campaign.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-[#242426] border border-[#242426]">
            {OUR_APPROACH_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-[#141414] p-7 flex flex-col justify-between hover:bg-[#1C1C1F] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-bold text-[#D71920]">
                      PILLAR // {pillar.code}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
                  </div>
                  <h3 className="mt-5 font-display font-bold text-lg text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#242426]">
                  <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#71717A]">
                    STANDARD PROTOCOL
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership / Founder Link Section */}
      <section className="border-b border-[#242426] bg-[#0A0A0A]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="border border-[#242426] bg-[#141414] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 bg-[#D71920] inline-block" />
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                  AGENCY LEADERSHIP
                </span>
              </div>
              <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-white">
                Led by {FOUNDER_INFO.name}, {FOUNDER_INFO.role}
              </h2>
              <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed max-w-2xl">
                {FOUNDER_INFO.paragraphs[0]} {FOUNDER_INFO.paragraphs[1]}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                href="/founder"
                className="inline-flex items-center justify-center gap-2 bg-[#0A0A0A] border border-[#242426] hover:border-[#D71920] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-4 transition-colors"
              >
                <span>View Founder Profile</span>
                <ArrowRight className="w-4 h-4 text-[#D71920]" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-4 transition-colors"
              >
                <span>Work With ClipBlox</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
