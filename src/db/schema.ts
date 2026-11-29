import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const campaignInquiries = pgTable("campaign_inquiries", {
  id: serial("id").primaryKey(),
  referenceCode: text("reference_code").notNull().unique(),
  fullName: text("full_name").notNull(),
  companyName: text("company_name").notNull(),
  workEmail: text("work_email").notNull(),
  websiteOrSocial: text("website_or_social").notNull(),
  campaignType: text("campaign_type").notNull(),
  estimatedBudget: text("estimated_budget").notNull(),
  projectDescription: text("project_description").notNull(),
  status: text("status").notNull().default("received"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type CampaignInquiry = typeof campaignInquiries.$inferSelect;
export type NewCampaignInquiry = typeof campaignInquiries.$inferInsert;
