"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND_INFO } from "@/lib/clipblox-data";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Our Process", href: "/process" },
  { label: "Founder", href: "/founder" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0A0A0A]/92 backdrop-blur-md border-b border-[#242426]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Identity Mark */}
        <Link
          href="/"
          className="group flex items-center gap-3.5 focus:outline-none"
          aria-label="ClipBlox Home"
        >
          <div className="w-9 h-9 bg-[#141414] border border-[#242426] group-hover:border-[#D71920] transition-colors flex items-center justify-center relative">
            <span className="w-2.5 h-5 bg-[#D71920] block mr-0.5" />
            <div className="flex flex-col gap-1">
              <span className="w-3 h-2 bg-white block" />
              <span className="w-3 h-2 bg-[#D71920] block" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg tracking-wider text-white leading-none">
              CLIPBLOX
            </span>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] mt-1">
              AGENCY &amp; NETWORK
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-white"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#D71920]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs uppercase tracking-[0.12em] px-5 py-3.5 transition-colors"
          >
            <span>Work With Us</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#242426] bg-[#141414] text-white hover:border-[#D71920] transition-colors"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#242426] bg-[#0A0A0A]">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 flex flex-col gap-4">
            <div className="grid grid-cols-1 divide-y divide-[#242426] border border-[#242426] bg-[#141414]">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#1C1C1F] text-white border-l-2 border-l-[#D71920]"
                        : "text-[#A1A1AA] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#71717A]">
                      {active ? "ACTIVE" : "GO"}
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs uppercase tracking-[0.12em] px-5 py-4 transition-colors"
              >
                <span>Work With Us</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-[#A1A1AA] border-t border-[#242426]">
              <span className="font-mono-tech uppercase tracking-wider text-[11px]">
                Business Desk:
              </span>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="text-white hover:text-[#D71920] transition-colors font-mono-tech text-xs"
              >
                {BRAND_INFO.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
