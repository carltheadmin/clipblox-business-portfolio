import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { BRAND_INFO, SOCIAL_LINKS_LIST } from "@/lib/clipblox-data";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#242426] text-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Architectural Grid Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-x border-[#242426] divide-y lg:divide-y-0 lg:divide-x divide-[#242426]">
          {/* Col 1: Brand Identity */}
          <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <Link href="/" className="inline-flex items-center gap-3.5 group">
                <div className="w-8 h-8 bg-[#141414] border border-[#242426] group-hover:border-[#D71920] transition-colors flex items-center justify-center">
                  <span className="w-2 h-4 bg-[#D71920] block mr-0.5" />
                  <div className="flex flex-col gap-0.5">
                    <span className="w-2.5 h-1.5 bg-white block" />
                    <span className="w-2.5 h-1.5 bg-[#D71920] block" />
                  </div>
                </div>
                <span className="font-display font-bold text-xl tracking-wider text-white">
                  CLIPBLOX
                </span>
              </Link>
              <p className="mt-4 text-base text-white font-medium max-w-sm">
                {BRAND_INFO.tagline}
              </p>
              <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed max-w-md">
                Official business and partnership portfolio for ClipBlox—connecting
                brands with a coordinated network of content creators to execute
                short-form promotional campaigns across major social platforms.
              </p>
            </div>

            <div className="pt-4 border-t border-[#242426] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                  OFFICIAL BUSINESS EMAIL
                </span>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="mt-1 inline-flex items-center gap-2 text-sm font-mono-tech text-white hover:text-[#D71920] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D71920]" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#242426] bg-[#141414] hover:border-[#D71920] px-4 py-2.5 text-xs font-mono-tech uppercase tracking-wider text-white transition-colors self-start sm:self-auto"
              >
                <span>Start Inquiry</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D71920]" />
              </Link>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-3 p-8 sm:p-10">
            <span className="block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920] mb-5">
              NAVIGATION
            </span>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Partnerships", href: "/partnerships" },
                { label: "Our Process", href: "/process" },
                { label: "Founder", href: "/founder" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-[#71717A]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Official Channels & Socials */}
          <div className="lg:col-span-4 p-8 sm:p-10">
            <span className="block font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920] mb-5">
              OFFICIAL CHANNELS &amp; SOCIALS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIAL_LINKS_LIST.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-[#242426] bg-[#141414] hover:border-[#D71920] p-3.5 transition-colors flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-white group-hover:text-[#D71920] transition-colors">
                      {social.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#D71920] transition-colors" />
                  </div>
                  <span className="mt-1.5 font-mono-tech text-[11px] text-[#A1A1AA] truncate">
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-x border-t border-[#242426] px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0A0A0A]">
          <p className="font-mono-tech text-xs text-[#A1A1AA]">
            © 2026 ClipBlox. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-xs font-mono-tech text-[#71717A]">
            <span>CREATOR CLIPPING AGENCY &amp; CAMPAIGN MANAGEMENT</span>
            <a
              href={BRAND_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A1A1AA] hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <span>clipbloxnation.vercel.app</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
