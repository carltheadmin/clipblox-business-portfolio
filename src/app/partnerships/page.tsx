import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  FileText,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { PARTNERSHIPS_DATA } from "@/lib/clipblox-data";
import { PartnershipDossierCard } from "@/components/PartnershipDossierCard";

export const metadata: Metadata = {
  title: "Our Partnerships & Case Studies | Nilo.io & Revix",
  description:
    "Explore ClipBlox's verified partnership collaborations and campaign case studies with Nilo.io (Nilo Clip & Earn) and Revix (Private Clipping Campaign).",
};

export default function PartnershipsPage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* Page Hero */}
      <section className="border-b border-[#242426] bg-editorial-grid">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#141414] border border-[#242426]">
              <span className="w-2 h-2 bg-[#D71920] inline-block" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                OFFICIAL PORTFOLIO RECORD // CASE STUDIES
              </span>
            </div>

            <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              OUR PARTNERSHIPS
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-white font-medium leading-relaxed">
              Real campaign collaborations. Structured creator operations.
              Short-form content distribution.
            </p>
            <p className="mt-3 text-base text-[#A1A1AA] leading-relaxed">
              Below are selected campaign collaborations from the prepared
              ClipBlox portfolio. Each partnership record links directly to its
              approved public case study documentation.
            </p>
          </div>
        </div>
      </section>

      {/* Equal Visual Importance Dossier Grid */}
      <section className="border-b border-[#242426]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {PARTNERSHIPS_DATA.map((partner) => (
              <PartnershipDossierCard
                key={partner.id}
                partnership={partner}
                mode="detailed"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Side-by-Side Case Study Operational Matrix */}
      <section className="border-b border-[#242426] bg-[#141414]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#D71920] inline-block" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                PORTFOLIO COMPARISON // CASE STUDY SPECIFICATIONS
              </span>
            </div>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white">
              PARTNERSHIP CASE STUDY INDEX
            </h2>
            <p className="mt-2 text-base text-[#A1A1AA]">
              A structured overview of verified campaign attributes, distribution
              channels, and direct links to the official Google Docs case
              studies.
            </p>
          </div>

          <div className="border border-[#242426] bg-[#0A0A0A] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-[#242426] bg-[#141414] font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA]">
                  <th className="p-5 border-r border-[#242426]">
                    Portfolio Attribute
                  </th>
                  <th className="p-5 border-r border-[#242426] text-white">
                    PARTNERSHIP 01 — NILO.IO
                  </th>
                  <th className="p-5 text-white">PARTNERSHIP 02 — REVIX</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#242426] text-sm">
                <tr>
                  <td className="p-5 border-r border-[#242426] font-mono-tech text-xs text-[#A1A1AA] uppercase">
                    Brand Name
                  </td>
                  <td className="p-5 border-r border-[#242426] font-semibold text-white">
                    Nilo.io
                  </td>
                  <td className="p-5 font-semibold text-white">Revix</td>
                </tr>
                <tr>
                  <td className="p-5 border-r border-[#242426] font-mono-tech text-xs text-[#A1A1AA] uppercase">
                    Campaign Title
                  </td>
                  <td className="p-5 border-r border-[#242426] text-white">
                    Nilo Clip &amp; Earn
                  </td>
                  <td className="p-5 text-white">Private Clipping Campaign</td>
                </tr>
                <tr>
                  <td className="p-5 border-r border-[#242426] font-mono-tech text-xs text-[#A1A1AA] uppercase">
                    Campaign Format
                  </td>
                  <td className="p-5 border-r border-[#242426] text-[#A1A1AA]">
                    Creator-led clipping and UGC promotion
                  </td>
                  <td className="p-5 text-[#A1A1AA]">
                    Creator-led short-form video clipping
                  </td>
                </tr>
                <tr>
                  <td className="p-5 border-r border-[#242426] font-mono-tech text-xs text-[#A1A1AA] uppercase">
                    Supported Platforms
                  </td>
                  <td className="p-5 border-r border-[#242426] font-mono-tech text-xs text-white">
                    TikTok, Instagram Reels, YouTube Shorts
                  </td>
                  <td className="p-5 font-mono-tech text-xs text-white">
                    TikTok, Instagram Reels, YouTube Shorts
                  </td>
                </tr>
                <tr>
                  <td className="p-5 border-r border-[#242426] font-mono-tech text-xs text-[#A1A1AA] uppercase">
                    Verified Portfolio Record
                  </td>
                  <td className="p-5 border-r border-[#242426] text-[#A1A1AA] space-y-1">
                    <div>
                      <span className="text-white font-mono-tech font-semibold">
                        2,495,900
                      </span>{" "}
                      reported cumulative views
                    </div>
                    <div>
                      <span className="text-white font-mono-tech font-semibold">
                        265
                      </span>{" "}
                      dashboard submissions
                    </div>
                    <div>
                      <span className="text-white font-mono-tech font-semibold">
                        346
                      </span>{" "}
                      creators recorded in portfolio record
                    </div>
                    <div className="text-xs font-mono-tech text-[#71717A]">
                      Campaign period: August 12 – September 26, 2026
                    </div>
                  </td>
                  <td className="p-5 text-[#A1A1AA] space-y-1">
                    <div>
                      Campaign organization &amp; creator coordination
                    </div>
                    <div>
                      Structured content guidelines &amp; submission management
                    </div>
                    <div>
                      Systematic content review &amp; campaign reporting
                    </div>
                    <div className="text-xs font-mono-tech text-[#71717A]">
                      Verified operational scope per approved case study
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="p-5 border-r border-[#242426] font-mono-tech text-xs text-[#A1A1AA] uppercase">
                    Official Case Study Document
                  </td>
                  <td className="p-5 border-r border-[#242426]">
                    <a
                      href="https://docs.google.com/document/d/1h132yiEB78FdAz0Fu31Z8VbBq0-cTqrN/edit?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Nilo.io Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </td>
                  <td className="p-5">
                    <a
                      href="https://docs.google.com/document/d/1-J8Xaj-_BxtEAi70RkcoLjx1hsh2k9sr/edit?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>View Revix Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Portfolio Disclosure Standards Box */}
          <div className="mt-8 border border-[#242426] bg-[#0A0A0A] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-3xl">
              <ShieldCheck className="w-6 h-6 text-[#D71920] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-bold text-base text-white">
                  Portfolio Transparency &amp; Confidentiality Standard
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  ClipBlox presents only verified campaign records and approved
                  public case study documentation. Private commercial agreements,
                  creator payout structures, and confidential client terms are
                  never exposed publicly.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[#242426] bg-[#141414] hover:border-[#D71920] px-5 py-3 text-xs font-mono-tech uppercase tracking-wider text-white transition-colors shrink-0"
            >
              <span>Discuss a Partnership</span>
              <ArrowUpRight className="w-4 h-4 text-[#D71920]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
