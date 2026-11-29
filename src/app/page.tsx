import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  Layers,
  CheckSquare,
  Share2,
} from "lucide-react";
import {
  BRAND_INFO,
  HOME_SERVICE_PREVIEWS,
  PARTNERSHIPS_DATA,
} from "@/lib/clipblox-data";
import { DistributionSchematic } from "@/components/DistributionSchematic";
import { PartnershipDossierCard } from "@/components/PartnershipDossierCard";
import { FaqSection } from "@/components/FaqSection";

export default function HomePage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-[#242426] bg-editorial-grid overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left 7 Columns: Editorial Typography & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#141414] border border-[#242426]">
                  <span className="w-2 h-2 bg-[#D71920] inline-block" />
                  <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                    CREATOR CLIPPING AGENCY &amp; CAMPAIGN MANAGEMENT
                  </span>
                </div>

                <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-6xl lg:text-[64px] leading-[1.03] tracking-tight text-white">
                  TURN CONTENT <br className="hidden sm:inline" />
                  INTO <span className="text-[#D71920]">REACH.</span>
                </h1>

                <div className="mt-6 space-y-4 max-w-2xl">
                  <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
                    ClipBlox helps brands scale their visibility through
                    creator-powered short-form content campaigns.
                  </p>
                  <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                    We coordinate creators, manage campaign operations, and
                    distribute promotional content across major social
                    platforms.
                  </p>
                </div>

                {/* Primary & Secondary CTAs */}
                <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-3 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] px-8 py-4 transition-colors"
                  >
                    <span>Work With Us</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/partnerships"
                    className="inline-flex items-center justify-center gap-3 border border-[#242426] bg-[#141414] hover:border-white text-white font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] px-8 py-4 transition-colors"
                  >
                    <span>Explore Our Partnerships</span>
                    <ArrowRight className="w-4 h-4 text-[#A1A1AA]" />
                  </Link>
                </div>
              </div>

              {/* Bottom Hero Operational Bar */}
              <div className="mt-12 pt-8 border-t border-[#242426] grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                    DISTRIBUTION CHANNELS
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs sm:text-sm font-semibold text-white">
                    TikTok · Reels · Shorts
                  </span>
                </div>
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                    CAMPAIGN FORMATS
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs sm:text-sm font-semibold text-white">
                    Clipping &amp; Creator UGC
                  </span>
                </div>
                <div>
                  <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                    OPERATIONAL MODEL
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs sm:text-sm font-semibold text-white">
                    Managed Brief-to-Report
                  </span>
                </div>
              </div>
            </div>

            {/* Right 5 Columns: Architectural Distribution Schematic */}
            <div className="lg:col-span-5">
              <DistributionSchematic />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST / EXPERIENCE SECTION */}
      <section className="border-b border-[#242426] bg-[#0A0A0A]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#242426] bg-[#141414] divide-y lg:divide-y-0 lg:divide-x divide-[#242426]">
            {/* Left 7 Columns: Narrative */}
            <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 bg-[#D71920] inline-block" />
                  <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                    NETWORK INFRASTRUCTURE &amp; OPERATIONS
                  </span>
                </div>
                <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                  BUILT AROUND CREATORS. DESIGNED FOR BRANDS.
                </h2>
                <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                  ClipBlox operates a creator network with{" "}
                  <span className="text-white font-semibold">
                    more than 2,700 community members
                  </span>
                  . Our network infrastructure connects brand promotional
                  objectives with structured creator participation across
                  short-form social platforms.
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Rather than leaving creator outreach and content guidelines
                  disorganized, ClipBlox provides brands with a structured
                  operational layer: preparing campaign instructions,
                  distributing approved promotional assets, collecting published
                  submissions, and organizing campaign activity reports.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#242426] flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-white hover:text-[#D71920] transition-colors"
                >
                  <span>Read About Our Agency Model</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D71920]" />
                </Link>
                <Link
                  href="/process"
                  className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[#A1A1AA] hover:text-white transition-colors"
                >
                  <span>Inspect 6-Step Campaign Process</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right 5 Columns: Verified Community Size Specification */}
            <div className="lg:col-span-5 p-8 sm:p-12 bg-[#0A0A0A] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                    CLIPBLOX COMMUNITY SCALE
                  </span>
                  <Users className="w-5 h-5 text-[#D71920]" />
                </div>

                <div className="mt-6">
                  <span className="font-mono-tech font-bold text-5xl sm:text-6xl text-white tracking-tight block">
                    {BRAND_INFO.communitySize}
                  </span>
                  <span className="mt-2 inline-block px-2.5 py-1 bg-[#141414] border border-[#242426] font-mono-tech text-xs uppercase tracking-widest text-[#D71920]">
                    COMMUNITY MEMBERS — TOTAL NETWORK COMMUNITY SIZE
                  </span>
                </div>

                <p className="mt-5 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed border-l-2 border-[#D71920] pl-4">
                  {BRAND_INFO.communityNote}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#242426] grid grid-cols-2 gap-4">
                <div className="p-3.5 bg-[#141414] border border-[#242426]">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                    PRIMARY CHANNELS
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs font-semibold text-white">
                    Whop &amp; Discord Hub
                  </span>
                </div>
                <div className="p-3.5 bg-[#141414] border border-[#242426]">
                  <span className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#71717A]">
                    COORDINATION
                  </span>
                  <span className="mt-1 block font-mono-tech text-xs font-semibold text-white">
                    Structured Briefs
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO — 4 SERVICE PREVIEWS */}
      <section className="border-b border-[#242426] bg-[#0A0A0A]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 bg-[#D71920] inline-block" />
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                  CORE CAPABILITIES // WHAT WE DO
                </span>
              </div>
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                STRUCTURED CAMPAIGN OPERATIONS
              </h2>
              <p className="mt-2 text-base text-[#A1A1AA] max-w-2xl">
                From campaign setup and creator recruitment to multi-platform
                distribution and submission review, ClipBlox manages every phase
                of execution.
              </p>
            </div>

            <Link
              href="/services"
              className="self-start md:self-auto inline-flex items-center gap-2.5 border border-[#242426] bg-[#141414] hover:border-[#D71920] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowUpRight className="w-4 h-4 text-[#D71920]" />
            </Link>
          </div>

          {/* 4-Card Architectural Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#242426] border border-[#242426]">
            {HOME_SERVICE_PREVIEWS.map((service, index) => {
              const icons = [Layers, Share2, Users, CheckSquare];
              const IconComponent = icons[index % icons.length];
              return (
                <div
                  key={service.code}
                  className="bg-[#141414] p-8 sm:p-10 flex flex-col justify-between group hover:bg-[#1C1C1F] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold text-[#D71920] tracking-widest">
                        SERVICE // {service.code}
                      </span>
                      <div className="w-9 h-9 border border-[#242426] bg-[#0A0A0A] flex items-center justify-center group-hover:border-[#D71920] transition-colors">
                        <IconComponent className="w-4 h-4 text-white" />
                      </div>
                    </div>

                    <h3 className="mt-6 font-display font-bold text-xl sm:text-2xl text-white">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#242426] flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#71717A]">
                      {service.tag}
                    </span>
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-white group-hover:text-[#D71920] transition-colors"
                    >
                      <span>Specification</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PARTNERSHIPS */}
      <section className="border-b border-[#242426] bg-[#0A0A0A]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 bg-[#D71920] inline-block" />
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                  VERIFIED PORTFOLIO RECORD
                </span>
              </div>
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                PARTNERSHIPS &amp; CAMPAIGN EXPERIENCE
              </h2>
              <p className="mt-2 text-base text-[#A1A1AA] max-w-2xl">
                Explore selected collaborations that demonstrate ClipBlox&apos;s
                approach to creator coordination, content distribution, and
                campaign management.
              </p>
            </div>

            <Link
              href="/partnerships"
              className="self-start md:self-auto inline-flex items-center gap-2.5 border border-[#242426] bg-[#141414] hover:border-[#D71920] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 transition-colors"
            >
              <span>View Partnerships Page</span>
              <ArrowUpRight className="w-4 h-4 text-[#D71920]" />
            </Link>
          </div>

          {/* Equal-importance side-by-side partnership cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PARTNERSHIPS_DATA.map((partner) => (
              <PartnershipDossierCard
                key={partner.id}
                partnership={partner}
                mode="featured"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <FaqSection />

      {/* 6. CLOSING CTA */}
      <section className="border-t border-[#242426] bg-[#141414] bg-editorial-grid">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="border border-[#242426] bg-[#0A0A0A] p-8 sm:p-14 lg:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 bg-[#D71920] inline-block" />
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                  PARTNERSHIP INQUIRIES // CAMPAIGN INTAKE
                </span>
              </div>
              <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                LET&apos;S BUILD YOUR NEXT CREATOR CAMPAIGN.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                Have a brand, product, or campaign you want to promote?
                Let&apos;s discuss how ClipBlox can help bring it to more
                audiences through creator-powered distribution.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-3 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] px-8 py-4.5 transition-colors"
              >
                <span>Contact ClipBlox</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="inline-flex items-center justify-center gap-2 border border-[#242426] bg-[#141414] hover:border-white text-white font-mono-tech text-xs px-6 py-3.5 transition-colors"
              >
                <span>{BRAND_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
