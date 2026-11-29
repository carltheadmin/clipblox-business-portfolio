export const BRAND_INFO = {
  name: "ClipBlox",
  category: "Creator Clipping Agency & Campaign Management",
  tagline: "Creator campaigns. Community-powered distribution.",
  website: "https://clipbloxnation.vercel.app/",
  email: "clipbloxnation@gmail.com",
  communitySize: "2,700+",
  communityNote:
    "ClipBlox operates a creator network with more than 2,700 community members. This figure represents total community size across the ClipBlox network, rather than the number of active or contracted creators on an individual campaign.",
  socials: {
    whop: "https://whop.com/clipbloxnation",
    discord: "https://discord.gg/Z5Gt5Rvgd9",
    instagram: "https://instagram.com/clipblox.nation",
    tiktok: "https://tiktok.com/@clipblox.agency",
    youtube: "https://youtube.com/@clipbloxagency",
    x: "https://x.com/clipbloxnation",
  },
} as const;

export const SOCIAL_LINKS_LIST = [
  {
    name: "Whop",
    handle: "whop.com/clipbloxnation",
    url: BRAND_INFO.socials.whop,
    category: "Campaign Hub",
  },
  {
    name: "Discord",
    handle: "discord.gg/Z5Gt5Rvgd9",
    url: BRAND_INFO.socials.discord,
    category: "Creator Network",
  },
  {
    name: "Instagram",
    handle: "@clipblox.nation",
    url: BRAND_INFO.socials.instagram,
    category: "Social Channel",
  },
  {
    name: "TikTok",
    handle: "@clipblox.agency",
    url: BRAND_INFO.socials.tiktok,
    category: "Social Channel",
  },
  {
    name: "YouTube",
    handle: "@clipbloxagency",
    url: BRAND_INFO.socials.youtube,
    category: "Video Channel",
  },
  {
    name: "X",
    handle: "@clipbloxnation",
    url: BRAND_INFO.socials.x,
    category: "Updates",
  },
] as const;

export const HOME_SERVICE_PREVIEWS = [
  {
    code: "01",
    title: "Creator Campaign Management",
    description:
      "We organize and manage creator-led promotional campaigns from setup to execution.",
    tag: "Operations & Execution",
  },
  {
    code: "02",
    title: "Short-Form Content Distribution",
    description:
      "We help brands distribute promotional content through TikTok, Instagram Reels, and YouTube Shorts.",
    tag: "Multi-Platform Reach",
  },
  {
    code: "03",
    title: "Creator Network Coordination",
    description:
      "We connect campaigns with creators and provide structured instructions, resources, and submission workflows.",
    tag: "Network Workflow",
  },
  {
    code: "04",
    title: "Campaign Monitoring & Reporting",
    description:
      "We monitor campaign activity, review submissions, and organize performance information for reporting.",
    tag: "Verification & Logs",
  },
] as const;

export const DETAILED_SERVICES = [
  {
    id: "campaign-management",
    code: "A",
    number: "01",
    title: "Creator Campaign Management",
    summary:
      "End-to-end operational organization for creator-led promotional campaigns—from initial campaign architecture and instruction preparation to daily execution oversight.",
    description:
      "ClipBlox organizes campaigns, prepares structured creator instructions, coordinates participating creators, and manages day-to-day campaign execution. We translate brand promotional objectives into clear operational workflows that independent creators can follow consistently.",
    capabilities: [
      "Campaign structure setup and timeline coordination",
      "Preparation of comprehensive creator briefs and operational instructions",
      "Centralized distribution of brand assets and promotional requirements",
      "Active campaign oversight and creator support throughout execution",
    ],
    platforms: ["Campaign Operations", "Creator Briefing", "Execution Management"],
  },
  {
    id: "short-form-distribution",
    code: "B",
    number: "02",
    title: "Short-Form Content Distribution",
    summary:
      "Coordinated distribution of promotional short-form video content across major vertical video ecosystems.",
    description:
      "We help brands distribute promotional content through creator channels across the leading vertical video platforms. Depending on campaign requirements, creator-produced clips and promotional formats are formatted and published natively across key short-form channels.",
    capabilities: [
      "TikTok native short-form video publishing and format alignment",
      "Instagram Reels distribution for vertical social discovery",
      "YouTube Shorts publishing for cross-platform short-form visibility",
      "Platform-specific caption, tag, and call-to-action compliance checks",
    ],
    platforms: ["TikTok", "Instagram Reels", "YouTube Shorts"],
  },
  {
    id: "clipping-ugc",
    code: "C",
    number: "03",
    title: "Clipping & UGC Campaigns",
    summary:
      "Transforming approved brand footage, streams, trailers, and promotional assets into native short-form videos.",
    description:
      "Creators transform approved brand footage, promotional materials, and campaign resources into engaging short-form videos. Whether working from official brand source libraries or producing structured UGC variations, creators follow approved brand guardrails.",
    capabilities: [
      "Repurposing approved brand footage and source libraries into short-form clips",
      "Creator-produced UGC variations aligned with campaign messaging",
      "Standardized hook, pacing, and visual asset integration guidelines",
      "Quality compliance checks against brand usage rules",
    ],
    platforms: ["Source Asset Clipping", "Creator UGC", "Brand Guidelines"],
  },
  {
    id: "creator-recruitment",
    code: "D",
    number: "04",
    title: "Creator Recruitment & Coordination",
    summary:
      "Identifying, onboarding, and coordinating creators from the ClipBlox network for structured campaign participation.",
    description:
      "We manage the process of identifying, onboarding, and coordinating creators for campaign participation. Drawing from our network of more than 2,700 community members, we communicate campaign requirements, onboard participants, and maintain organized communication channels.",
    capabilities: [
      "Creator outreach and campaign participation onboarding",
      "Structured communication channels and resource hubs",
      "Clear distribution of editing rules, required disclosures, and asset packs",
      "Ongoing creator coordination to keep submission pipelines active",
    ],
    platforms: ["Creator Onboarding", "Resource Distribution", "Network Coordination"],
  },
  {
    id: "monitoring-reporting",
    code: "E",
    number: "05",
    title: "Campaign Monitoring & Reporting",
    summary:
      "Structured submission collection, link verification, content review, performance tracking, and organized reporting.",
    description:
      "We handle submission collection, content review, performance tracking, and campaign reporting. Every submitted post is reviewed against campaign guidelines, organized into structured tracking records, and compiled into transparent campaign updates.",
    capabilities: [
      "Centralized collection of published video links and creator submissions",
      "Content verification against mandatory campaign guidelines and assets",
      "Tracking of available campaign activity and submission volume",
      "Structured portfolio and campaign reporting for brand stakeholders",
    ],
    platforms: ["Submission Review", "Activity Tracking", "Campaign Reporting"],
  },
] as const;

export interface PartnershipRecord {
  id: "nilo" | "revix";
  index: string;
  brand: string;
  campaignName: string;
  campaignFormat: string;
  platforms: string[];
  caseStudyUrl: string;
  buttonLabel: string;
  shortDescription: string;
  fullDescription: string[];
  metricsLabel: string;
  metricsNote: string;
  indicators: {
    label: string;
    value: string;
    subtext: string;
  }[];
  operationalHighlights: string[];
  evidencePreview: {
    headerTitle: string;
    headerBadge: string;
    periodOrScope: string;
    rows: {
      col1: string;
      col2: string;
      col3: string;
    }[];
  };
}

export const PARTNERSHIPS_DATA: PartnershipRecord[] = [
  {
    id: "nilo",
    index: "PARTNERSHIP 01",
    brand: "Nilo.io",
    campaignName: "Nilo Clip & Earn",
    campaignFormat: "Creator-led clipping and UGC promotion",
    platforms: ["TikTok", "Instagram Reels", "YouTube Shorts"],
    caseStudyUrl:
      "https://docs.google.com/document/d/1h132yiEB78FdAz0Fu31Z8VbBq0-cTqrN/edit?usp=sharing",
    buttonLabel: "View Nilo.io Case Study",
    shortDescription:
      "A creator-led clipping and UGC promotion campaign organized across TikTok, Instagram Reels, and YouTube Shorts, coordinating creator onboarding, submission tracking, and multi-platform distribution.",
    fullDescription: [
      "For the Nilo Clip & Earn campaign, ClipBlox coordinated creator participation, distributed campaign guidelines and promotional assets, and managed the submission and review workflow across TikTok, Instagram Reels, and YouTube Shorts.",
      "Across the campaign period from August 12 to September 26, 2026, the prepared portfolio record documented 2,495,900 reported cumulative views across 265 dashboard submissions, with 346 creators recorded in the portfolio record.",
    ],
    metricsLabel: "PUBLICLY SHAREABLE PORTFOLIO INDICATORS",
    metricsNote:
      "Note: Creator count (346 creators recorded in the portfolio record) and dashboard submissions (265 dashboard submissions) are tracked as distinct metrics in the campaign record and do not imply a 1:1 submission ratio per recorded creator.",
    indicators: [
      {
        label: "Reported Cumulative Views",
        value: "2,495,900",
        subtext: "Documented in prepared portfolio record",
      },
      {
        label: "Dashboard Submissions",
        value: "265",
        subtext: "Recorded campaign dashboard submissions",
      },
      {
        label: "Recorded Creators",
        value: "346",
        subtext: "Creators recorded in portfolio record (distinct from submissions)",
      },
      {
        label: "Campaign Period",
        value: "Aug 12 – Sep 26, 2026",
        subtext: "Verified portfolio campaign window",
      },
    ],
    operationalHighlights: [
      "Coordinated creator-led clipping and UGC promotion workflows",
      "Multi-platform short-form distribution across TikTok, Instagram Reels, and YouTube Shorts",
      "Centralized dashboard submission collection and guideline compliance review",
      "Documented portfolio performance tracking across the Aug 12 – Sep 26, 2026 window",
    ],
    evidencePreview: {
      headerTitle: "NILO CLIP & EARN — PORTFOLIO RECORD SUMMARY",
      headerBadge: "VERIFIED CASE STUDY RECORD",
      periodOrScope: "AUGUST 12 – SEPTEMBER 26, 2026",
      rows: [
        {
          col1: "Cumulative Reported Views",
          col2: "TikTok / Reels / Shorts",
          col3: "2,495,900 Views",
        },
        {
          col1: "Dashboard Submissions",
          col2: "Verified Campaign Log",
          col3: "265 Submissions",
        },
        {
          col1: "Portfolio Creator Record",
          col2: "Registered Campaign Record",
          col3: "346 Creators Recorded",
        },
      ],
    },
  },
  {
    id: "revix",
    index: "PARTNERSHIP 02",
    brand: "Revix",
    campaignName: "Private Clipping Campaign",
    campaignFormat: "Creator-led short-form video clipping",
    platforms: ["TikTok", "Instagram Reels", "YouTube Shorts"],
    caseStudyUrl:
      "https://docs.google.com/document/d/1-J8Xaj-_BxtEAi70RkcoLjx1hsh2k9sr/edit?usp=sharing",
    buttonLabel: "View Revix Case Study",
    shortDescription:
      "A structured private clipping campaign where ClipBlox supported campaign organization, creator coordination, content guidelines, submission management, content review, and reporting.",
    fullDescription: [
      "ClipBlox partnered with Revix to support a Private Clipping Campaign focused on creator-led short-form video clipping across TikTok, Instagram Reels, and YouTube Shorts.",
      "Our operational scope encompassed end-to-end campaign organization, creator coordination, preparation of structured content guidelines, submission management, content review against campaign requirements, and organized campaign reporting.",
    ],
    metricsLabel: "VERIFIED OPERATIONAL CAMPAIGN SCOPE",
    metricsNote:
      "Note: In accordance with the approved Revix public portfolio case study, this summary presents verified operational scope and workflow deliverables without disclosing private campaign metrics or confidential commercial terms.",
    indicators: [
      {
        label: "Campaign Format",
        value: "Private Clipping",
        subtext: "Creator-led short-form video clipping",
      },
      {
        label: "Creator Operations",
        value: "Coordinated",
        subtext: "Campaign organization & creator onboarding",
      },
      {
        label: "Quality & Compliance",
        value: "Reviewed",
        subtext: "Content guidelines & submission review",
      },
      {
        label: "Distribution Channels",
        value: "3 Platforms",
        subtext: "TikTok, Instagram Reels & YouTube Shorts",
      },
    ],
    operationalHighlights: [
      "Campaign organization and structured workflow planning",
      "Creator coordination and distribution of approved content guidelines",
      "Submission management and systematic content review",
      "Cross-platform short-form clipping across TikTok, Instagram Reels, and YouTube Shorts with structured reporting",
    ],
    evidencePreview: {
      headerTitle: "REVIX — PRIVATE CLIPPING CAMPAIGN DOSSIER",
      headerBadge: "APPROVED PUBLIC CASE STUDY",
      periodOrScope: "OPERATIONAL DELIVERABLES & WORKFLOW",
      rows: [
        {
          col1: "Campaign Setup & Guidelines",
          col2: "Operational Planning",
          col3: "Structured Briefs",
        },
        {
          col1: "Creator Coordination",
          col2: "TikTok / Reels / Shorts",
          col3: "Managed Workflow",
        },
        {
          col1: "Submission & Reporting",
          col2: "Compliance & Review",
          col3: "Verified Reporting",
        },
      ],
    },
  },
];

export const CAMPAIGN_PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We learn about the brand, campaign objectives, target audience, and promotional requirements.",
    details: [
      "Review of brand positioning, product or project focus, and promotional priorities",
      "Identification of target short-form platforms (TikTok, Instagram Reels, YouTube Shorts)",
      "Assessment of available brand footage, creative assets, and key messaging guardrails",
    ],
    deliverable: "Campaign Scope & Objective Alignment",
  },
  {
    step: "02",
    title: "Campaign Planning",
    description:
      "We organize the campaign structure, creator requirements, content direction, and operational workflow.",
    details: [
      "Development of structured creator instructions and content formatting rules",
      "Setup of submission workflows, verification criteria, and campaign schedules",
      "Preparation of centralized asset packs and reference examples for creators",
    ],
    deliverable: "Structured Campaign Brief & Operational Workflow",
  },
  {
    step: "03",
    title: "Creator Coordination",
    description:
      "We recruit and coordinate creators while distributing the necessary campaign instructions and resources.",
    details: [
      "Outreach and onboarding of creators from the ClipBlox network",
      "Distribution of approved brand assets, editing requirements, and publishing instructions",
      "Direct operational support and Q&A coordination for participating creators",
    ],
    deliverable: "Onboarded Creators & Distributed Resource Pack",
  },
  {
    step: "04",
    title: "Content Production & Publishing",
    description:
      "Creators produce and publish promotional short-form content following the approved campaign guidelines.",
    details: [
      "Creation of short-form clips and UGC variations using approved brand materials",
      "Native publishing across TikTok, Instagram Reels, and YouTube Shorts",
      "Adherence to required captions, hooks, tags, and brand safety standards",
    ],
    deliverable: "Published Multi-Platform Short-Form Content",
  },
  {
    step: "05",
    title: "Submission & Review",
    description:
      "We collect published links, review submissions, and check content against campaign requirements.",
    details: [
      "Centralized intake of published video URLs and creator submission records",
      "Verification of each submission against campaign instructions and asset rules",
      "Filtering and organization of verified campaign submissions",
    ],
    deliverable: "Verified Submission Log & Quality Review",
  },
  {
    step: "06",
    title: "Monitoring & Reporting",
    description:
      "We organize campaign activity and available performance information into campaign updates and reports.",
    details: [
      "Ongoing monitoring of submission volume and available campaign indicators",
      "Compilation of structured campaign activity summaries",
      "Delivery of clear campaign documentation and reporting to the brand team",
    ],
    deliverable: "Organized Campaign Activity & Performance Report",
  },
] as const;

export const FOUNDER_INFO = {
  name: "Carl James",
  role: "Founder of ClipBlox",
  headline: "THE PERSON BEHIND CLIPBLOX",
  paragraphs: [
    "ClipBlox is led by its founder, Carl James, who focuses on building creator networks and organizing creator-powered marketing campaigns.",
    "His work centers on developing partnerships, coordinating campaign operations, and building systems that connect brands with independent content creators.",
  ],
  focusAreas: [
    {
      title: "Partnership Development",
      description:
        "Working directly with brands, game studios, and marketing teams to scope and structure short-form promotional campaigns.",
    },
    {
      title: "Campaign Operations",
      description:
        "Establishing clear creator guidelines, submission workflows, content review processes, and structured campaign reporting.",
    },
    {
      title: "Creator Network Systems",
      description:
        "Building and organizing the ClipBlox creator community to connect independent creators with structured brand campaigns.",
    },
  ],
} as const;

export const FAQ_ITEMS = [
  {
    question: "What is ClipBlox?",
    answer:
      "ClipBlox is a creator clipping agency and campaign management network that helps brands coordinate short-form promotional campaigns.",
  },
  {
    question: "What platforms do you support?",
    answer:
      "Campaigns may use TikTok, Instagram Reels, and YouTube Shorts, depending on the campaign requirements.",
  },
  {
    question: "How does a campaign work?",
    answer:
      "ClipBlox helps organize the campaign, coordinate creators, distribute content guidelines, manage submissions, and monitor campaign activity.",
  },
  {
    question: "Can brands provide their own promotional footage?",
    answer:
      "Yes. Approved brand footage and campaign resources can be used as the basis for creator-produced content, depending on the campaign guidelines.",
  },
  {
    question: "Does ClipBlox guarantee views or results?",
    answer:
      "No. Campaign outcomes depend on creator execution, platform distribution, audience response, and campaign conditions. ClipBlox focuses on campaign organization and execution rather than guaranteeing specific results.",
  },
  {
    question: "How can a brand start a partnership?",
    answer:
      "Brands can contact ClipBlox through the official business email or website contact form.",
  },
] as const;
