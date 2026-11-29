"use client";

import React, { useState } from "react";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/clipblox-data";

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const expandAll = () => {
    if (openIndices.length === FAQ_ITEMS.length) {
      setOpenIndices([]);
    } else {
      setOpenIndices(FAQ_ITEMS.map((_, i) => i));
    }
  };

  return (
    <section className="border-t border-[#242426] bg-[#0A0A0A]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-[#D71920] inline-block" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920]">
                OPERATIONAL FAQ // CLIENT BRIEFING
              </span>
            </div>
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p className="mt-2 text-base text-[#A1A1AA] max-w-2xl">
              Clear answers regarding ClipBlox campaign operations, supported
              platforms, creative guidelines, and partnership expectations.
            </p>
          </div>

          <button
            type="button"
            onClick={expandAll}
            className="self-start md:self-auto inline-flex items-center gap-2 border border-[#242426] bg-[#141414] hover:border-[#D71920] px-4 py-2.5 font-mono-tech text-xs uppercase tracking-wider text-white transition-colors"
          >
            <span>
              {openIndices.length === FAQ_ITEMS.length
                ? "Collapse All"
                : "Expand All Questions"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#D71920]" />
          </button>
        </div>

        <div className="border border-[#242426] divide-y divide-[#242426] bg-[#141414]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div key={item.question} className="transition-colors">
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 sm:px-8 py-6 text-left flex items-center justify-between gap-4 hover:bg-[#1C1C1F] transition-colors"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="font-mono-tech text-xs font-semibold text-[#D71920]">
                      0{idx + 1}
                    </span>
                    <span className="font-display font-bold text-base sm:text-lg text-white">
                      {item.question}
                    </span>
                  </div>
                  <div className="w-8 h-8 border border-[#242426] bg-[#0A0A0A] flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#D71920]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#A1A1AA]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-8 pb-6 pt-1 pl-14 sm:pl-20 bg-[#0A0A0A]/50 border-t border-[#242426]/60">
                    <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed max-w-3xl">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
