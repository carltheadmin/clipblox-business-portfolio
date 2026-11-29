import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers,
  Share2,
  Video,
  Users,
  BarChart3,
} from "lucide-react";
import { DETAILED_SERVICES } from "@/lib/clipblox-data";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Services | Creator Campaign Management & Distribution",
  description:
    "Explore ClipBlox's creator campaign management, short-form content distribution across TikTok, Instagram Reels, and YouTube Shorts, clipping and UGC campaigns, creator coordination, and reporting.",
};

export default function ServicesPage() {
  const icons = [Layers, Share2, Video, Users, BarChart3];

  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* Page Hero */}
      <section className="border-b border-[#242426] bg-editorial-grid">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#141414] border border-[#242426]">
              <span className="w-2 h-2 bg-[#D71920] inline-block" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                SERVICE ARCHITECTURE // FULL CAMPAIGN OPERATIONS
              </span>
            </div>

            <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              OUR SERVICES
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-[#A1A1AA] leading-relaxed">
              ClipBlox provides structured campaign management and creator
              coordination to help brands execute short-form promotional
              campaigns across TikTok, Instagram Reels, and YouTube Shorts.
            </p>

            {/* Quick Section Jump Bar */}
            <div className="mt-8 flex flex-wrap gap-2">
              {DETAILED_SERVICES.map((srv) => (
                <a
                  key={srv.id}
                  href={`#${srv.id}`}
                  className="px-3.5 py-2 bg-[#141414] border border-[#242426] hover:border-[#D71920] font-mono-tech text-xs text-white transition-colors"
                >
                  <span className="text-[#D71920] mr-1.5">{srv.code}.</span>
                  {srv.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections A – E */}
      <section className="border-b border-[#242426]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-12">
          {DETAILED_SERVICES.map((service, idx) => {
            const IconComponent = icons[idx % icons.length];
            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-28 border border-[#242426] bg-[#141414] grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#242426]"
              >
                {/* Left 5 Columns: Service Identifier & Summary */}
                <div className="lg:col-span-5 p-8 sm:p-10 bg-[#0A0A0A] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.16em] text-[#D71920]">
                        SECTION {service.code} // SERVICE {service.number}
                      </span>
                      <div className="w-10 h-10 border border-[#242426] bg-[#141414] flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-[#D71920]" />
                      </div>
                    </div>

                    <h2 className="mt-5 font-display font-bold text-2xl sm:text-3xl text-white">
                      {service.code}. {service.title}
                    </h2>

                    <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#242426]">
                    <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#71717A] mb-2.5">
                      SUPPORTED PLATFORMS &amp; WORKFLOW FOCUS
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {service.platforms.map((pl) => (
                        <span
                          key={pl}
                          className="px-3 py-1 bg-[#141414] border border-[#242426] font-mono-tech text-xs text-white"
                        >
                          {pl}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right 7 Columns: Operational Description & Deliverables */}
                <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                  <div>
                    <span className="block font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                      OPERATIONAL EXECUTION
                    </span>
                    <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-8">
                      <span className="block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920] mb-4">
                        KEY OPERATIONAL DELIVERABLES
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.capabilities.map((cap, i) => (
                          <div
                            key={i}
                            className="p-4 bg-[#0A0A0A] border border-[#242426] flex items-start gap-3"
                          >
                            <Check className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" />
                            <span className="text-sm text-white leading-snug">
                              {cap}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#242426] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="font-mono-tech text-xs text-[#71717A]">
                      CLIPBLOX CAMPAIGN OPERATIONS STANDARD
                    </span>
                    <Link
                      href={`/contact?campaign=${encodeURIComponent(
                        service.title
                      )}`}
                      className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-white hover:text-[#D71920] transition-colors"
                    >
                      <span>Inquire About {service.title}</span>
                      <ArrowRight className="w-4 h-4 text-[#D71920]" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Multi-Platform Distribution Spotlight */}
      <section className="border-b border-[#242426] bg-[#141414]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl mb-10">
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
              PLATFORM COVERAGE
            </span>
            <h2 className="mt-2 font-display font-bold text-3xl text-white">
              SHORT-FORM SOCIAL ECOSYSTEMS
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#A1A1AA]">
              Depending on campaign objectives, ClipBlox coordinates content
              distribution across the three primary short-form video platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#242426] border border-[#242426]">
            {[
              {
                name: "TikTok",
                code: "PLATFORM 01",
                description:
                  "Native vertical short-form clips and creator UGC engineered for algorithmic discovery, sound trends, and high-frequency promotional visibility.",
              },
              {
                name: "Instagram Reels",
                code: "PLATFORM 02",
                description:
                  "Short-form Reels distribution connecting promotional brand clips with Instagram feeds, Explore surfaces, and creator audiences.",
              },
              {
                name: "YouTube Shorts",
                code: "PLATFORM 03",
                description:
                  "Vertical short-form video publishing on YouTube Shorts to extend campaign reach across multi-platform creator channels.",
              },
            ].map((plat) => (
              <div key={plat.name} className="bg-[#0A0A0A] p-8">
                <span className="font-mono-tech text-xs text-[#D71920]">
                  {plat.code}
                </span>
                <h3 className="mt-3 font-display font-bold text-2xl text-white">
                  {plat.name}
                </h3>
                <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                  {plat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />

      {/* Closing CTA */}
      <section className="border-t border-[#242426] bg-[#141414] bg-editorial-grid">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="border border-[#242426] bg-[#0A0A0A] p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                NEXT STEPS // CAMPAIGN CONSULTATION
              </span>
              <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-white">
                Have a campaign in mind? Let&apos;s discuss it.
              </h2>
              <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
                Tell us about your brand, promotional footage, and campaign
                objectives—our team can outline a structured creator workflow.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] px-8 py-4.5 transition-colors shrink-0"
            >
              <span>Contact ClipBlox</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
