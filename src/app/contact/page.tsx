import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ArrowUpRight, Mail, Globe } from "lucide-react";
import { BRAND_INFO, SOCIAL_LINKS_LIST } from "@/lib/clipblox-data";
import { ContactInquiryForm } from "@/components/ContactInquiryForm";
import { FaqSection } from "@/components/FaqSection";

export const metadata: Metadata = {
  title: "Contact ClipBlox | Let's Work Together",
  description:
    "Contact ClipBlox to discuss your brand or creator clipping campaign. Reach out via clipbloxnation@gmail.com or submit a campaign inquiry.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#0A0A0A] text-white">
      {/* Page Hero */}
      <section className="border-b border-[#242426] bg-editorial-grid">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#141414] border border-[#242426]">
              <span className="w-2 h-2 bg-[#D71920] inline-block" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                OFFICIAL BUSINESS DESK // PARTNERSHIP INTAKE
              </span>
            </div>

            <h1 className="mt-6 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              LET&apos;S WORK TOGETHER.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-[#A1A1AA] leading-relaxed">
              Have a brand or campaign you&apos;d like to promote? Tell us about
              your project and the ClipBlox team can discuss the next steps.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Split Layout */}
      <section className="border-b border-[#242426]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 5 Columns: Direct Contact & Verified Channels */}
            <div className="lg:col-span-5 space-y-6">
              {/* Official Email Card */}
              <div className="border border-[#242426] bg-[#141414] p-7 sm:p-8">
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920] block">
                  01 // DIRECT EMAIL INQUIRIES
                </span>
                <h2 className="mt-2 font-display font-bold text-2xl text-white">
                  Official Business Email
                </h2>
                <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                  For direct partnership discussions, campaign briefs, and
                  business inquiries:
                </p>

                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="mt-5 w-full inline-flex items-center justify-between p-4 bg-[#0A0A0A] border border-[#242426] hover:border-[#D71920] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-[#D71920]" />
                    <span className="font-mono-tech text-sm font-semibold text-white group-hover:text-[#D71920] transition-colors">
                      {BRAND_INFO.email}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#D71920]" />
                </a>

                <div className="mt-4 pt-4 border-t border-[#242426] flex items-center justify-between text-xs font-mono-tech text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#D71920]" />
                    <span>OFFICIAL WEBSITE</span>
                  </span>
                  <a
                    href={BRAND_INFO.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#D71920] transition-colors"
                  >
                    clipbloxnation.vercel.app
                  </a>
                </div>
              </div>

              {/* Official Social & Platform Links */}
              <div className="border border-[#242426] bg-[#141414] p-7 sm:p-8">
                <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#D71920] block">
                  02 // OFFICIAL SOCIAL &amp; NETWORK LINKS
                </span>
                <h2 className="mt-2 font-display font-bold text-2xl text-white">
                  ClipBlox Channels
                </h2>
                <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                  Connect with ClipBlox across our official platforms and
                  social channels:
                </p>

                <div className="mt-6 grid grid-cols-1 gap-2.5">
                  {SOCIAL_LINKS_LIST.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-[#0A0A0A] border border-[#242426] hover:border-[#D71920] transition-colors flex items-center justify-between group"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-sm text-white group-hover:text-[#D71920] transition-colors">
                            {social.name}
                          </span>
                          <span className="px-2 py-0.5 bg-[#141414] border border-[#242426] font-mono-tech text-[10px] text-[#71717A] uppercase">
                            {social.category}
                          </span>
                        </div>
                        <span className="mt-1 block font-mono-tech text-xs text-[#A1A1AA]">
                          {social.url}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#D71920] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Validated Campaign Inquiry Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="border border-[#242426] bg-[#141414] p-10 text-sm font-mono-tech text-[#A1A1AA]">
                    Loading ClipBlox Campaign Inquiry Form...
                  </div>
                }
              >
                <ContactInquiryForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />
    </div>
  );
}
