import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Layers, Users, Handshake } from "lucide-react";
import { BRAND_INFO, FOUNDER_INFO, SOCIAL_LINKS_LIST } from "@/lib/clipblox-data";

export const metadata: Metadata = {
  title: "Founder | Carl James — Founder of ClipBlox",
  description:
    "Meet Carl James, Founder of ClipBlox, focused on building creator networks, developing partnerships, and coordinating creator-powered marketing campaigns.",
};

export default function FounderPage() {
  const focusIcons = [Handshake, Layers, Users];

  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* Page Hero */}
      <section className="border-b border-[#242426] bg-editorial-grid">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#141414] border border-[#242426]">
              <span className="w-2 h-2 bg-[#D71920] inline-block" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                LEADERSHIP PROFILE // AGENCY OPERATIONS
              </span>
            </div>

            <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              {FOUNDER_INFO.headline}
            </h1>
          </div>
        </div>
      </section>

      {/* Founder Profile Split Layout */}
      <section className="border-b border-[#242426]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#242426] bg-[#141414] divide-y lg:divide-y-0 lg:divide-x divide-[#242426]">
            {/* Left 5 Columns: Founder Identity Dossier */}
            <div className="lg:col-span-5 p-8 sm:p-12 bg-[#0A0A0A] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#242426] pb-4">
                  <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                    FOUNDER PROFILE
                  </span>
                  <span className="font-mono-tech text-xs text-[#71717A]">
                    CLIPBLOX
                  </span>
                </div>

                {/* Geometric Editorial Monogram Card */}
                <div className="mt-8 p-8 border border-[#242426] bg-[#141414] relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="w-16 h-16 bg-[#0A0A0A] border border-[#242426] flex items-center justify-center">
                      <span className="font-display font-extrabold text-2xl text-white tracking-wider">
                        CJ
                      </span>
                    </div>
                    <span className="px-3 py-1 bg-[#0A0A0A] border border-[#242426] font-mono-tech text-[10px] uppercase tracking-widest text-[#D71920]">
                      EXECUTIVE LEADERSHIP
                    </span>
                  </div>

                  <h2 className="mt-6 font-display font-bold text-3xl sm:text-4xl text-white">
                    {FOUNDER_INFO.name}
                  </h2>
                  <p className="mt-1 font-mono-tech text-sm uppercase tracking-[0.14em] text-[#D71920]">
                    {FOUNDER_INFO.role}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#242426] space-y-2.5 text-xs font-mono-tech">
                    <div className="flex items-center justify-between">
                      <span className="text-[#71717A]">ORGANIZATION</span>
                      <span className="text-white">ClipBlox</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#71717A]">FOCUS</span>
                      <span className="text-white">
                        Creator Networks &amp; Campaigns
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#71717A]">OFFICIAL EMAIL</span>
                      <a
                        href={`mailto:${BRAND_INFO.email}`}
                        className="text-white hover:text-[#D71920] transition-colors"
                      >
                        {BRAND_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#242426] flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-4 transition-colors"
                >
                  <span>Contact ClipBlox Business Desk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#242426] bg-[#141414] hover:border-white text-white font-mono-tech text-xs px-6 py-3.5 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D71920]" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* Right 7 Columns: Professional Introduction & Operational Focus */}
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920] block">
                  PROFESSIONAL INTRODUCTION
                </span>
                <h3 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-white">
                  Building Creator Networks &amp; Structured Marketing Campaigns
                </h3>

                <div className="mt-6 space-y-5">
                  {FOUNDER_INFO.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Operational Focus Pillars */}
                <div className="mt-10 pt-8 border-t border-[#242426]">
                  <span className="block font-mono-tech text-xs uppercase tracking-[0.16em] text-white mb-5">
                    CORE AREAS OF OPERATIONAL FOCUS
                  </span>

                  <div className="grid grid-cols-1 gap-4">
                    {FOUNDER_INFO.focusAreas.map((area, i) => {
                      const IconComp = focusIcons[i % focusIcons.length];
                      return (
                        <div
                          key={area.title}
                          className="p-6 bg-[#0A0A0A] border border-[#242426] flex items-start gap-4"
                        >
                          <div className="w-10 h-10 border border-[#242426] bg-[#141414] flex items-center justify-center shrink-0">
                            <IconComp className="w-4 h-4 text-[#D71920]" />
                          </div>
                          <div>
                            <h4 className="font-display font-bold text-lg text-white">
                              {area.title}
                            </h4>
                            <p className="mt-1.5 text-sm text-[#A1A1AA] leading-relaxed">
                              {area.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Official ClipBlox Channels */}
              <div className="mt-10 pt-6 border-t border-[#242426]">
                <span className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#71717A] mb-3">
                  OFFICIAL CLIPBLOX PLATFORMS &amp; CONTACT
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {SOCIAL_LINKS_LIST.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0A0A0A] border border-[#242426] hover:border-[#D71920] font-mono-tech text-xs text-white transition-colors"
                    >
                      <span>{soc.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D71920]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
