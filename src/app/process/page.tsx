import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ArrowRight } from "lucide-react";
import { CAMPAIGN_PROCESS_STEPS } from "@/lib/clipblox-data";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Our Process | From Campaign Brief to Content Distribution",
  description:
    "Explore ClipBlox's six-step campaign management process: Discovery, Campaign Planning, Creator Coordination, Content Production & Publishing, Submission & Review, and Monitoring & Reporting.",
};

export default function ProcessPage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* Page Hero */}
      <section className="border-b border-[#242426] bg-editorial-grid">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#141414] border border-[#242426]">
              <span className="w-2 h-2 bg-[#D71920] inline-block" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                OPERATIONAL WORKFLOW // 6-STAGE PIPELINE
              </span>
            </div>

            <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              FROM CAMPAIGN BRIEF TO CONTENT DISTRIBUTION.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-[#A1A1AA] leading-relaxed">
              Every ClipBlox campaign follows a structured six-step operational
              process—ensuring brand objectives, creator guidelines, submission
              verification, and campaign reporting remain organized from start to
              finish.
            </p>
          </div>
        </div>
      </section>

      {/* Six-Step Editorial Timeline */}
      <section className="border-b border-[#242426]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="relative border border-[#242426] bg-[#141414] divide-y divide-[#242426]">
            {CAMPAIGN_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#242426] group hover:bg-[#1C1C1F] transition-colors"
              >
                {/* Left 4 Columns: Step Number & Title */}
                <div className="lg:col-span-4 p-8 sm:p-10 bg-[#0A0A0A] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.16em] text-[#D71920]">
                        PHASE // {item.step}
                      </span>
                      <span className="w-2.5 h-2.5 bg-[#D71920] inline-block" />
                    </div>
                    <div className="mt-4 flex items-baseline gap-3">
                      <span className="font-mono-tech font-bold text-3xl sm:text-4xl text-[#D71920]">
                        {item.step}
                      </span>
                      <span className="text-[#71717A] font-mono-tech">—</span>
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                        {item.title}
                      </h2>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#242426]">
                    <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      STAGE OUTPUT
                    </span>
                    <span className="mt-1 block font-mono-tech text-xs font-semibold text-white">
                      {item.deliverable}
                    </span>
                  </div>
                </div>

                {/* Right 8 Columns: Core Description & Operational Breakdown */}
                <div className="lg:col-span-8 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-6 pt-6 border-t border-[#242426]">
                      <span className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA] mb-3.5">
                        OPERATIONAL ACTIVITIES IN THIS PHASE
                      </span>
                      <ul className="space-y-2.5">
                        {item.details.map((detail, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm sm:text-base text-[#A1A1AA]"
                          >
                            <Check className="w-4 h-4 text-[#D71920] shrink-0 mt-1" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand vs ClipBlox Collaboration Structure */}
      <section className="border-b border-[#242426] bg-[#141414]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl mb-12">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
              COLLABORATION ROLES
            </span>
            <h2 className="mt-2 font-display font-bold text-3xl text-white">
              HOW BRANDS &amp; CLIPBLOX COLLABORATE
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">
              A streamlined division of responsibilities keeps brand teams
              focused on high-level strategy while ClipBlox handles creator
              operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#242426] border border-[#242426]">
            <div className="bg-[#0A0A0A] p-8 sm:p-10">
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                CLIENT / BRAND TEAM PROVIDES
              </span>
              <h3 className="mt-3 font-display font-bold text-2xl text-white">
                Brand Direction &amp; Source Materials
              </h3>
              <ul className="mt-6 space-y-3 text-sm sm:text-base text-[#A1A1AA]">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-[#D71920] mt-2 shrink-0" />
                  <span>
                    Campaign objectives, target audience, and promotional timeline
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-[#D71920] mt-2 shrink-0" />
                  <span>
                    Approved promotional footage, logos, or campaign asset packs
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-[#D71920] mt-2 shrink-0" />
                  <span>
                    Key talking points, brand guardrails, and required tags or links
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-[#0A0A0A] p-8 sm:p-10">
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                CLIPBLOX AGENCY EXECUTES
              </span>
              <h3 className="mt-3 font-display font-bold text-2xl text-white">
                Creator Coordination &amp; Campaign Operations
              </h3>
              <ul className="mt-6 space-y-3 text-sm sm:text-base text-[#A1A1AA]">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-[#D71920] mt-2 shrink-0" />
                  <span>
                    Translating brand goals into structured creator instructions
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-[#D71920] mt-2 shrink-0" />
                  <span>
                    Recruiting, onboarding, and coordinating participating creators
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-[#D71920] mt-2 shrink-0" />
                  <span>
                    Collecting published links, reviewing submissions, and
                    organizing reports
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#242426] bg-[#0A0A0A] p-6">
            <span className="text-sm text-[#A1A1AA]">
              Ready to initiate Phase 01 (Discovery) for your upcoming campaign?
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 transition-colors"
            >
              <span>Start Campaign Discovery</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />
    </div>
  );
}
