import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, FileText, ShieldCheck } from "lucide-react";
import { PartnershipRecord } from "@/lib/clipblox-data";

interface PartnershipDossierCardProps {
  partnership: PartnershipRecord;
  mode?: "featured" | "detailed";
}

export function PartnershipDossierCard({
  partnership,
  mode = "detailed",
}: PartnershipDossierCardProps) {
  return (
    <article className="border border-[#242426] bg-[#141414] flex flex-col justify-between transition-colors hover:border-[#3F3F46]">
      <div>
        {/* Top Dossier Bar */}
        <div className="px-6 py-4 border-b border-[#242426] bg-[#0A0A0A] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-[#D71920] inline-block" />
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-white">
              {partnership.index} // {partnership.brand.toUpperCase()}
            </span>
          </div>
          <span className="px-2.5 py-1 bg-[#141414] border border-[#242426] font-mono-tech text-[10px] uppercase tracking-widest text-[#A1A1AA]">
            {partnership.campaignFormat}
          </span>
        </div>

        {/* Brand & Campaign Header */}
        <div className="p-6 sm:p-8 border-b border-[#242426]">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <span className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D71920]">
                BRAND PARTNER: {partnership.brand}
              </span>
              <h3 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                {partnership.campaignName}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {partnership.platforms.map((platform) => (
                <span
                  key={platform}
                  className="px-2.5 py-1 bg-[#0A0A0A] border border-[#242426] font-mono-tech text-[11px] text-white"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          {mode === "featured" ? (
            <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {partnership.shortDescription}
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {partnership.fullDescription.map((para, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>

        {/* Approved Portfolio Evidence Visual Representation */}
        <div className="p-6 sm:p-8 border-b border-[#242426] bg-[#0A0A0A]/60">
          <div className="border border-[#242426] bg-[#0A0A0A]">
            {/* Browser/Dashboard Frame Top Bar */}
            <div className="px-4 py-2.5 border-b border-[#242426] bg-[#141414] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D71920]" />
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-white">
                  {partnership.evidencePreview.headerTitle}
                </span>
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#D71920]">
                {partnership.evidencePreview.headerBadge}
              </span>
            </div>

            {/* Evidence Record Table */}
            <div className="p-4 space-y-2.5">
              <div className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-wider text-[#71717A] pb-1.5 border-b border-[#242426]">
                <span>PORTFOLIO RECORD PARAMETER</span>
                <span>SCOPE / WINDOW: {partnership.evidencePreview.periodOrScope}</span>
              </div>
              {partnership.evidencePreview.rows.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 items-center gap-2 py-2 px-3 bg-[#141414] border border-[#242426] text-xs"
                >
                  <span className="col-span-5 font-medium text-white">
                    {row.col1}
                  </span>
                  <span className="col-span-4 font-mono-tech text-[11px] text-[#A1A1AA]">
                    {row.col2}
                  </span>
                  <span className="col-span-3 text-right font-mono-tech text-[11px] font-semibold text-white">
                    {row.col3}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2x2 Verified Indicators / Scope Grid (Equal Visual Weight for Both Partnerships) */}
        <div className="p-6 sm:p-8 border-b border-[#242426]">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D71920]">
              {partnership.metricsLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#242426] border border-[#242426]">
            {partnership.indicators.map((ind) => (
              <div key={ind.label} className="bg-[#0A0A0A] p-4 sm:p-5">
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                  {ind.label}
                </span>
                <span className="mt-1.5 block font-mono-tech font-bold text-xl sm:text-2xl text-white">
                  {ind.value}
                </span>
                <span className="mt-1 block text-xs text-[#71717A]">
                  {ind.subtext}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-[#A1A1AA] leading-relaxed bg-[#0A0A0A] border border-[#242426] p-3.5 font-mono-tech">
            {partnership.metricsNote}
          </p>
        </div>

        {/* Detailed Operational Scope List (shown in detailed mode) */}
        {mode === "detailed" && (
          <div className="p-6 sm:p-8 border-b border-[#242426]">
            <span className="block font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white mb-3.5">
              OPERATIONAL EXECUTION HIGHLIGHTS
            </span>
            <ul className="space-y-2.5">
              {partnership.operationalHighlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                >
                  <Check className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="p-6 sm:p-8 bg-[#0A0A0A] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <a
          href={partnership.caseStudyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-4 transition-colors"
        >
          <FileText className="w-4 h-4" />
          <span>
            {mode === "featured" ? "View Case Study" : partnership.buttonLabel}
          </span>
          <ArrowUpRight className="w-4 h-4" />
        </a>

        {mode === "featured" ? (
          <Link
            href="/partnerships"
            className="inline-flex items-center justify-center gap-2 border border-[#242426] bg-[#141414] hover:border-white text-white font-semibold text-xs uppercase tracking-[0.12em] px-5 py-4 transition-colors"
          >
            <span>Full Partnership Details</span>
            <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
          </Link>
        ) : (
          <Link
            href={`/contact?campaign=${encodeURIComponent(
              partnership.campaignFormat
            )}`}
            className="inline-flex items-center justify-center gap-2 border border-[#242426] bg-[#141414] hover:border-white text-white font-semibold text-xs uppercase tracking-[0.12em] px-5 py-4 transition-colors"
          >
            <span>Inquire About Similar Scope</span>
            <ArrowUpRight className="w-4 h-4 text-[#A1A1AA]" />
          </Link>
        )}
      </div>
    </article>
  );
}
