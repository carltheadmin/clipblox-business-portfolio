"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Mail,
  Database,
  Search,
} from "lucide-react";
import { BRAND_INFO } from "@/lib/clipblox-data";

const CAMPAIGN_TYPES = [
  "Creator Campaign Management",
  "Short-Form Content Distribution",
  "Clipping & UGC Campaigns",
  "Creator Recruitment & Coordination",
  "Campaign Monitoring & Reporting",
  "Full End-to-End Creator Campaign",
  "Other / Custom Partnership Inquiry",
];

const BUDGET_RANGES = [
  "Under $2,500",
  "$2,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "To Be Discussed / Custom Scope",
];

interface SubmittedInquiry {
  id: number;
  referenceCode: string;
  fullName: string;
  companyName: string;
  workEmail: string;
  websiteOrSocial: string;
  campaignType: string;
  estimatedBudget: string;
  projectDescription: string;
  status: string;
  createdAt: string;
}

export function ContactInquiryForm() {
  const searchParams = useSearchParams();
  const preselectedCampaign = searchParams?.get("campaign") || "";

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [websiteOrSocial, setWebsiteOrSocial] = useState("");
  const [campaignType, setCampaignType] = useState(
    CAMPAIGN_TYPES.includes(preselectedCampaign)
      ? preselectedCampaign
      : CAMPAIGN_TYPES[0]
  );
  const [estimatedBudget, setEstimatedBudget] = useState(BUDGET_RANGES[1]);
  const [projectDescription, setProjectDescription] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedInquiry | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  // Reference Code Lookup State
  const [lookupRef, setLookupRef] = useState("");
  const [lookupResult, setLookupResult] = useState<{
    referenceCode: string;
    companyName: string;
    campaignType: string;
    estimatedBudget: string;
    status: string;
    createdAt: string;
  } | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [isLookingUp, setIsLookingUp] = useState(false);

  useEffect(() => {
    if (
      preselectedCampaign &&
      CAMPAIGN_TYPES.some(
        (c) => c.toLowerCase() === preselectedCampaign.toLowerCase()
      )
    ) {
      const match = CAMPAIGN_TYPES.find(
        (c) => c.toLowerCase() === preselectedCampaign.toLowerCase()
      );
      if (match) setCampaignType(match);
    }
  }, [preselectedCampaign]);

  const validateClient = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = "Please enter your full name.";
    }
    if (!companyName.trim() || companyName.trim().length < 2) {
      errs.companyName = "Please enter your company or brand name.";
    }
    if (
      !workEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())
    ) {
      errs.workEmail = "Please enter a valid work email address.";
    }
    if (!websiteOrSocial.trim() || websiteOrSocial.trim().length < 3) {
      errs.websiteOrSocial =
        "Please provide your website URL or social media link.";
    }
    if (!campaignType.trim()) {
      errs.campaignType = "Please select a campaign type.";
    }
    if (!estimatedBudget.trim()) {
      errs.estimatedBudget = "Please select an estimated campaign budget.";
    }
    if (!projectDescription.trim() || projectDescription.trim().length < 15) {
      errs.projectDescription =
        "Please enter at least 15 characters describing your campaign or project.";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    if (!validateClient()) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          workEmail,
          websiteOrSocial,
          campaignType,
          estimatedBudget,
          projectDescription,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setGeneralError(
          data.error || "Unable to submit inquiry. Please verify your inputs."
        );
        return;
      }

      setSubmittedRecord(data.inquiry);
      setLookupRef(data.inquiry.referenceCode);
    } catch {
      setGeneralError(
        "A network error occurred while saving your inquiry. Please try again or email clipbloxnation@gmail.com directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildFormattedBrief = (rec: SubmittedInquiry) => {
    return [
      `CLIPBLOX CAMPAIGN INQUIRY — REF: ${rec.referenceCode}`,
      `--------------------------------------------------`,
      `Full Name: ${rec.fullName}`,
      `Company / Brand: ${rec.companyName}`,
      `Work Email: ${rec.workEmail}`,
      `Website / Social Link: ${rec.websiteOrSocial}`,
      `Campaign Type: ${rec.campaignType}`,
      `Estimated Campaign Budget: ${rec.estimatedBudget}`,
      ``,
      `Project Description:`,
      rec.projectDescription,
    ].join("\n");
  };

  const handleCopyBrief = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(buildFormattedBrief(submittedRecord));
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      // ignore clipboard error
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);
    if (!lookupRef.trim()) {
      setLookupError("Enter a reference code (e.g. CBX-1234567).");
      return;
    }
    setIsLookingUp(true);
    try {
      const res = await fetch(
        `/api/inquiries?ref=${encodeURIComponent(lookupRef.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || "Inquiry not found.");
      } else {
        setLookupResult(data.inquiry);
      }
    } catch {
      setLookupError("Failed to verify inquiry record.");
    } finally {
      setIsLookingUp(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Main Form Container */}
      <div className="border border-[#242426] bg-[#141414]">
        {/* Form Top Bar */}
        <div className="px-6 py-4 border-b border-[#242426] bg-[#0A0A0A] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-[#D71920] inline-block" />
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-white">
              PARTNERSHIP &amp; CAMPAIGN INQUIRY FORM
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#A1A1AA]">
            <Database className="w-3.5 h-3.5 text-[#D71920]" />
            <span>POSTGRESQL INTAKE + DIRECT EMAIL</span>
          </span>
        </div>

        {submittedRecord ? (
          /* Post-Submission Verified Database Receipt + Direct Email Action */
          <div className="p-6 sm:p-10 space-y-6">
            <div className="p-5 bg-[#0A0A0A] border border-[#D71920] flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-[#D71920] shrink-0 mt-0.5" />
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-widest text-[#D71920]">
                  DATABASE RECORD CONFIRMED // REF: {submittedRecord.referenceCode}
                </span>
                <h3 className="mt-1 font-display font-bold text-2xl text-white">
                  Inquiry Recorded in ClipBlox Database
                </h3>
                <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                  Your project brief for{" "}
                  <span className="text-white font-semibold">
                    {submittedRecord.companyName}
                  </span>{" "}
                  has been validated and stored in our PostgreSQL campaign
                  intake database under reference code{" "}
                  <span className="font-mono-tech text-white font-semibold">
                    {submittedRecord.referenceCode}
                  </span>
                  .
                </p>
              </div>
            </div>

            {/* Transparent Delivery & Setup Notice per Prompt Rules */}
            <div className="p-5 bg-[#0A0A0A] border border-[#242426] space-y-3">
              <span className="block font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                DELIVERY DESTINATION &amp; EMAIL RELAY STATUS
              </span>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                1.{" "}
                <strong className="text-white">Backend Database Storage:</strong>{" "}
                Active and verified. Your submission is stored in the PostgreSQL{" "}
                <code className="font-mono-tech text-white">
                  campaign_inquiries
                </code>{" "}
                table.
              </p>
              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                2.{" "}
                <strong className="text-white">
                  Outbound SMTP Email Integration:
                </strong>{" "}
                External third-party SMTP email relay requires an{" "}
                <code className="font-mono-tech text-white">SMTP_URI</code> /
                transactional email provider key in production. To immediately
                open a direct email thread with{" "}
                <span className="font-mono-tech text-white">
                  {BRAND_INFO.email}
                </span>{" "}
                containing your exact brief, use the one-click button below.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
                    `[ClipBlox Campaign Inquiry ${submittedRecord.referenceCode}] ${submittedRecord.companyName} — ${submittedRecord.campaignType}`
                  )}&body=${encodeURIComponent(
                    buildFormattedBrief(submittedRecord)
                  )}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#D71920] hover:bg-[#B8141A] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Email Copy ({BRAND_INFO.email})</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-2 border border-[#242426] bg-[#141414] hover:border-white text-white font-mono-tech text-xs uppercase tracking-wider px-5 py-3.5 transition-colors"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="w-4 h-4 text-[#D71920]" />
                      <span>Copied Brief to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#A1A1AA]" />
                      <span>Copy Inquiry Brief</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Summary Dossier of Submitted Inquiry */}
            <div className="border border-[#242426] bg-[#0A0A0A] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#242426] pb-3">
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA]">
                  SUBMITTED BRIEF SUMMARY
                </span>
                <span className="font-mono-tech text-xs text-[#D71920]">
                  STATUS: {submittedRecord.status.toUpperCase()}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono-tech">
                <div>
                  <span className="text-[#71717A] block">FULL NAME</span>
                  <span className="text-white">{submittedRecord.fullName}</span>
                </div>
                <div>
                  <span className="text-[#71717A] block">COMPANY / BRAND</span>
                  <span className="text-white">
                    {submittedRecord.companyName}
                  </span>
                </div>
                <div>
                  <span className="text-[#71717A] block">WORK EMAIL</span>
                  <span className="text-white">{submittedRecord.workEmail}</span>
                </div>
                <div>
                  <span className="text-[#71717A] block">WEBSITE / SOCIAL</span>
                  <span className="text-white">
                    {submittedRecord.websiteOrSocial}
                  </span>
                </div>
                <div>
                  <span className="text-[#71717A] block">CAMPAIGN TYPE</span>
                  <span className="text-white">
                    {submittedRecord.campaignType}
                  </span>
                </div>
                <div>
                  <span className="text-[#71717A] block">ESTIMATED BUDGET</span>
                  <span className="text-white">
                    {submittedRecord.estimatedBudget}
                  </span>
                </div>
              </div>
              <div className="pt-2 border-t border-[#242426] text-xs">
                <span className="font-mono-tech text-[#71717A] block mb-1">
                  PROJECT DESCRIPTION
                </span>
                <p className="text-[#A1A1AA] leading-relaxed">
                  {submittedRecord.projectDescription}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmittedRecord(null);
                setFullName("");
                setCompanyName("");
                setWorkEmail("");
                setWebsiteOrSocial("");
                setProjectDescription("");
              }}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA] hover:text-white transition-colors"
            >
              <span>← Submit Another Campaign Inquiry</span>
            </button>
          </div>
        ) : (
          /* Inquiry Form */
          <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-10 space-y-6">
            {generalError && (
              <div className="p-4 bg-[#0A0A0A] border border-[#EF4444] flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-white">{generalError}</p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* 1. Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA] mb-2"
                >
                  Full Name <span className="text-[#D71920]">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (fieldErrors.fullName) {
                      setFieldErrors((prev) => ({ ...prev, fullName: "" }));
                    }
                  }}
                  placeholder="Alex Morgan"
                  className={`w-full h-12 px-4 bg-[#0A0A0A] border text-sm text-white placeholder-[#71717A] focus:outline-none transition-colors ${
                    fieldErrors.fullName
                      ? "border-[#EF4444]"
                      : "border-[#242426] focus:border-[#D71920]"
                  }`}
                />
                {fieldErrors.fullName && (
                  <p className="mt-1.5 text-xs text-[#EF4444] font-mono-tech">
                    {fieldErrors.fullName}
                  </p>
                )}
              </div>

              {/* 2. Company / Brand */}
              <div>
                <label
                  htmlFor="companyName"
                  className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA] mb-2"
                >
                  Company / Brand <span className="text-[#D71920]">*</span>
                </label>
                <input
                  id="companyName"
                  type="text"
                  value={companyName}
                  onChange={(e) => {
                    setCompanyName(e.target.value);
                    if (fieldErrors.companyName) {
                      setFieldErrors((prev) => ({ ...prev, companyName: "" }));
                    }
                  }}
                  placeholder="Acme Studios / Brand Name"
                  className={`w-full h-12 px-4 bg-[#0A0A0A] border text-sm text-white placeholder-[#71717A] focus:outline-none transition-colors ${
                    fieldErrors.companyName
                      ? "border-[#EF4444]"
                      : "border-[#242426] focus:border-[#D71920]"
                  }`}
                />
                {fieldErrors.companyName && (
                  <p className="mt-1.5 text-xs text-[#EF4444] font-mono-tech">
                    {fieldErrors.companyName}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* 3. Work Email */}
              <div>
                <label
                  htmlFor="workEmail"
                  className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA] mb-2"
                >
                  Work Email <span className="text-[#D71920]">*</span>
                </label>
                <input
                  id="workEmail"
                  type="email"
                  value={workEmail}
                  onChange={(e) => {
                    setWorkEmail(e.target.value);
                    if (fieldErrors.workEmail) {
                      setFieldErrors((prev) => ({ ...prev, workEmail: "" }));
                    }
                  }}
                  placeholder="alex@company.com"
                  className={`w-full h-12 px-4 bg-[#0A0A0A] border text-sm text-white placeholder-[#71717A] focus:outline-none transition-colors ${
                    fieldErrors.workEmail
                      ? "border-[#EF4444]"
                      : "border-[#242426] focus:border-[#D71920]"
                  }`}
                />
                {fieldErrors.workEmail && (
                  <p className="mt-1.5 text-xs text-[#EF4444] font-mono-tech">
                    {fieldErrors.workEmail}
                  </p>
                )}
              </div>

              {/* 4. Website or Social Media Link */}
              <div>
                <label
                  htmlFor="websiteOrSocial"
                  className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA] mb-2"
                >
                  Website or Social Media Link{" "}
                  <span className="text-[#D71920]">*</span>
                </label>
                <input
                  id="websiteOrSocial"
                  type="text"
                  value={websiteOrSocial}
                  onChange={(e) => {
                    setWebsiteOrSocial(e.target.value);
                    if (fieldErrors.websiteOrSocial) {
                      setFieldErrors((prev) => ({
                        ...prev,
                        websiteOrSocial: "",
                      }));
                    }
                  }}
                  placeholder="https://yourbrand.com or @brandhandle"
                  className={`w-full h-12 px-4 bg-[#0A0A0A] border text-sm text-white placeholder-[#71717A] focus:outline-none transition-colors ${
                    fieldErrors.websiteOrSocial
                      ? "border-[#EF4444]"
                      : "border-[#242426] focus:border-[#D71920]"
                  }`}
                />
                {fieldErrors.websiteOrSocial && (
                  <p className="mt-1.5 text-xs text-[#EF4444] font-mono-tech">
                    {fieldErrors.websiteOrSocial}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* 5. Campaign Type */}
              <div>
                <label
                  htmlFor="campaignType"
                  className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA] mb-2"
                >
                  Campaign Type <span className="text-[#D71920]">*</span>
                </label>
                <select
                  id="campaignType"
                  value={campaignType}
                  onChange={(e) => setCampaignType(e.target.value)}
                  className="w-full h-12 px-4 bg-[#0A0A0A] border border-[#242426] focus:border-[#D71920] text-sm text-white focus:outline-none transition-colors"
                >
                  {CAMPAIGN_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#0A0A0A]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* 6. Estimated Campaign Budget */}
              <div>
                <label
                  htmlFor="estimatedBudget"
                  className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA] mb-2"
                >
                  Estimated Campaign Budget{" "}
                  <span className="text-[#D71920]">*</span>
                </label>
                <select
                  id="estimatedBudget"
                  value={estimatedBudget}
                  onChange={(e) => setEstimatedBudget(e.target.value)}
                  className="w-full h-12 px-4 bg-[#0A0A0A] border border-[#242426] focus:border-[#D71920] text-sm text-white focus:outline-none transition-colors"
                >
                  {BUDGET_RANGES.map((budget) => (
                    <option key={budget} value={budget} className="bg-[#0A0A0A]">
                      {budget}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 7. Project Description */}
            <div>
              <label
                htmlFor="projectDescription"
                className="block font-mono-tech text-xs uppercase tracking-wider text-[#A1A1AA] mb-2"
              >
                Project Description <span className="text-[#D71920]">*</span>
              </label>
              <textarea
                id="projectDescription"
                rows={5}
                value={projectDescription}
                onChange={(e) => {
                  setProjectDescription(e.target.value);
                  if (fieldErrors.projectDescription) {
                    setFieldErrors((prev) => ({
                      ...prev,
                      projectDescription: "",
                    }));
                  }
                }}
                placeholder="Tell us about your brand, campaign goals, target platforms (TikTok, Instagram Reels, YouTube Shorts), available promotional footage, and desired timeline..."
                className={`w-full p-4 bg-[#0A0A0A] border text-sm text-white placeholder-[#71717A] focus:outline-none transition-colors ${
                  fieldErrors.projectDescription
                    ? "border-[#EF4444]"
                    : "border-[#242426] focus:border-[#D71920]"
                }`}
              />
              {fieldErrors.projectDescription && (
                <p className="mt-1.5 text-xs text-[#EF4444] font-mono-tech">
                  {fieldErrors.projectDescription}
                </p>
              )}
            </div>

            {/* Submission Destination Disclosure & Submit Button */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#242426]">
              <p className="text-xs text-[#A1A1AA] max-w-md leading-relaxed">
                Inquiries are validated and stored directly in the ClipBlox
                PostgreSQL campaign intake database. You can also send a direct
                email copy to{" "}
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-white underline hover:text-[#D71920]"
                >
                  {BRAND_INFO.email}
                </a>
                .
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-3 bg-[#D71920] hover:bg-[#B8141A] disabled:opacity-50 text-white font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] px-8 py-4 transition-colors shrink-0 cursor-pointer"
              >
                <span>{isSubmitting ? "Recording Inquiry..." : "Send Inquiry"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Reference Code Verification Box (Queries PostgreSQL `/api/inquiries`) */}
      <div className="border border-[#242426] bg-[#141414] p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#D71920]">
              INQUIRY RECORD VERIFICATION // DATABASE LOOKUP
            </span>
            <h3 className="mt-1 font-display font-bold text-lg text-white">
              Verify an Existing Inquiry Reference Code
            </h3>
            <p className="mt-1 text-xs text-[#A1A1AA]">
              Already submitted a brief? Enter your Reference Code (e.g.{" "}
              <code className="font-mono-tech text-white">CBX-...</code>) to
              check its recorded status in PostgreSQL.
            </p>
          </div>

          <form
            onSubmit={handleLookup}
            className="flex items-stretch gap-2 shrink-0"
          >
            <input
              type="text"
              value={lookupRef}
              onChange={(e) => setLookupRef(e.target.value)}
              placeholder="CBX-1234567"
              aria-label="Inquiry Reference Code"
              className="h-11 px-3.5 bg-[#0A0A0A] border border-[#242426] focus:border-[#D71920] font-mono-tech text-xs text-white placeholder-[#71717A] focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLookingUp}
              className="h-11 px-4 bg-[#0A0A0A] border border-[#242426] hover:border-[#D71920] font-mono-tech text-xs uppercase tracking-wider text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#D71920]" />
              <span>{isLookingUp ? "Checking..." : "Verify"}</span>
            </button>
          </form>
        </div>

        {lookupError && (
          <p className="mt-3 text-xs font-mono-tech text-[#EF4444]">
            {lookupError}
          </p>
        )}

        {lookupResult && (
          <div className="mt-4 p-4 bg-[#0A0A0A] border border-[#242426] flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tech">
            <div>
              <span className="text-[#71717A] block">REFERENCE</span>
              <span className="text-white font-semibold">
                {lookupResult.referenceCode}
              </span>
            </div>
            <div>
              <span className="text-[#71717A] block">COMPANY / BRAND</span>
              <span className="text-white">{lookupResult.companyName}</span>
            </div>
            <div>
              <span className="text-[#71717A] block">CAMPAIGN TYPE</span>
              <span className="text-white">{lookupResult.campaignType}</span>
            </div>
            <div>
              <span className="text-[#71717A] block">STATUS</span>
              <span className="text-[#10B981] uppercase font-semibold">
                {lookupResult.status}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
