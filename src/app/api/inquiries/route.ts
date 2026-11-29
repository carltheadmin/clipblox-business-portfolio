import { NextRequest, NextResponse } from "next/server";
import { db, pool } from "@/db";
import { campaignInquiries } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

async function ensureTableExists() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS campaign_inquiries (
      id SERIAL PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      company_name TEXT NOT NULL,
      work_email TEXT NOT NULL,
      website_or_social TEXT NOT NULL,
      campaign_type TEXT NOT NULL,
      estimated_budget TEXT NOT NULL,
      project_description TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'received',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    );
  `);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function GET(request: NextRequest) {
  try {
    await ensureTableExists();
    const { searchParams } = new URL(request.url);
    const ref = searchParams.get("ref")?.trim().toUpperCase();

    if (ref) {
      const results = await db
        .select()
        .from(campaignInquiries)
        .where(eq(campaignInquiries.referenceCode, ref))
        .limit(1);

      if (results.length === 0) {
        return NextResponse.json(
          { error: "No inquiry record found with that reference code." },
          { status: 404 }
        );
      }

      const item = results[0];
      return NextResponse.json({
        inquiry: {
          referenceCode: item.referenceCode,
          companyName: item.companyName,
          campaignType: item.campaignType,
          estimatedBudget: item.estimatedBudget,
          status: item.status,
          createdAt: item.createdAt,
        },
      });
    }

    const recent = await db
      .select({
        referenceCode: campaignInquiries.referenceCode,
        companyName: campaignInquiries.companyName,
        campaignType: campaignInquiries.campaignType,
        status: campaignInquiries.status,
        createdAt: campaignInquiries.createdAt,
      })
      .from(campaignInquiries)
      .orderBy(desc(campaignInquiries.createdAt))
      .limit(5);

    return NextResponse.json({ recentInquiries: recent });
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    return NextResponse.json(
      { error: "Failed to query inquiry records." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureTableExists();
    const body = await request.json();

    const fullName = String(body.fullName ?? "").trim();
    const companyName = String(body.companyName ?? "").trim();
    const workEmail = String(body.workEmail ?? "").trim();
    const websiteOrSocial = String(body.websiteOrSocial ?? "").trim();
    const campaignType = String(body.campaignType ?? "").trim();
    const estimatedBudget = String(body.estimatedBudget ?? "").trim();
    const projectDescription = String(body.projectDescription ?? "").trim();

    const errors: Record<string, string> = {};

    if (!fullName || fullName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!companyName || companyName.length < 2) {
      errors.companyName = "Please enter your company or brand name.";
    }
    if (!workEmail || !isValidEmail(workEmail)) {
      errors.workEmail = "Please enter a valid business or work email address.";
    }
    if (!websiteOrSocial || websiteOrSocial.length < 3) {
      errors.websiteOrSocial =
        "Please provide your website URL or primary social handle.";
    }
    if (!campaignType) {
      errors.campaignType = "Please select a campaign type.";
    }
    if (!estimatedBudget) {
      errors.estimatedBudget = "Please select an estimated campaign budget range.";
    }
    if (!projectDescription || projectDescription.length < 15) {
      errors.projectDescription =
        "Please provide a brief project description (at least 15 characters).";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: "Validation failed. Please check the highlighted fields.", errors },
        { status: 400 }
      );
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const timestampPart = Date.now().toString().slice(-3);
    const referenceCode = `CBX-${randomDigits}${timestampPart}`;

    const [inserted] = await db
      .insert(campaignInquiries)
      .values({
        referenceCode,
        fullName,
        companyName,
        workEmail,
        websiteOrSocial,
        campaignType,
        estimatedBudget,
        projectDescription,
        status: "received",
      })
      .returning();

    return NextResponse.json(
      {
        success: true,
        message:
          "Your inquiry has been recorded in the ClipBlox campaign intake database.",
        inquiry: {
          id: inserted.id,
          referenceCode: inserted.referenceCode,
          fullName: inserted.fullName,
          companyName: inserted.companyName,
          workEmail: inserted.workEmail,
          websiteOrSocial: inserted.websiteOrSocial,
          campaignType: inserted.campaignType,
          estimatedBudget: inserted.estimatedBudget,
          projectDescription: inserted.projectDescription,
          status: inserted.status,
          createdAt: inserted.createdAt,
        },
        deliveryNote:
          "Recorded in ClipBlox PostgreSQL database. For immediate direct email threading, you can also trigger a direct email copy to clipbloxnation@gmail.com.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error saving campaign inquiry:", error);
    return NextResponse.json(
      {
        error:
          "An unexpected server error occurred while recording your inquiry. Please try again or email clipbloxnation@gmail.com directly.",
      },
      { status: 500 }
    );
  }
}
