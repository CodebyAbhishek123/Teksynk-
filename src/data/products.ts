export interface ProductModule {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
  icon:
    | "UserPlus"
    | "Kanban"
    | "MessageSquare"
    | "BellRing"
    | "BarChart3"
    | "Plug";
}

export const CRM_MODULES: ProductModule[] = [
  {
    id: "lead-management",
    title: "Lead Management",
    description:
      "Capture every inquiry from your website, WhatsApp, campaigns, or manual entry into a structured inbox—organized with source tracking, ownership, and priority.",
    capabilities: [
      "Centralized lead capture & deduplication",
      "Source tagging & status tracking",
      "Smart assignment to sales reps",
      "Complete inquiry history at a glance",
    ],
    icon: "UserPlus",
  },
  {
    id: "sales-pipeline",
    title: "Sales Pipeline",
    description:
      "Visualize every opportunity across customizable pipeline stages so managers and executives instantly see where deals move forward and where they stall.",
    capabilities: [
      "Visual stage-by-stage deal tracking",
      "Custom pipeline stages for your process",
      "Deal value & expected close monitoring",
      "Bottleneck visibility for sales leaders",
    ],
    icon: "Kanban",
  },
  {
    id: "communication",
    title: "Communication",
    description:
      "Keep customer conversations connected to the record. Log calls, emails, and WhatsApp touchpoints alongside internal notes so the entire team shares full context.",
    capabilities: [
      "Unified WhatsApp & email context",
      "Call logs & structured internal notes",
      "Timestamped activity timeline",
      "Seamless handoffs between team members",
    ],
    icon: "MessageSquare",
  },
  {
    id: "follow-ups",
    title: "Follow-ups",
    description:
      "Never let a warm prospect slip through the cracks. Schedule next actions, trigger timely reminders, and give sales reps a focused daily queue.",
    capabilities: [
      "Scheduled callbacks & task queues",
      "Overdue & upcoming follow-up alerts",
      "Recurring check-in workflows",
      "Clear accountability per lead",
    ],
    icon: "BellRing",
  },
  {
    id: "reports",
    title: "Reports",
    description:
      "Replace guesswork and manual spreadsheets with live dashboards highlighting lead velocity, conversion rates, source performance, and team activity.",
    capabilities: [
      "Pipeline & stage conversion summaries",
      "Lead source performance breakdown",
      "Team activity & follow-up metrics",
      "Actionable management dashboards",
    ],
    icon: "BarChart3",
  },
  {
    id: "integrations",
    title: "Integrations",
    description:
      "Connect Teksynk CRM to the rest of your stack—websites, lead forms, WhatsApp APIs, webhooks, and automation workflows—so data moves automatically.",
    capabilities: [
      "Website form & webhook connectivity",
      "WhatsApp Business API readiness",
      "n8n & REST API workflow syncing",
      "Custom integration options for teams",
    ],
    icon: "Plug",
  },
];

export const HRMS_PLANNED_MODULES = [
  {
    title: "Attendance Tracking",
    description:
      "Streamlined daily attendance visibility, shift logs, and exception tracking designed for growing offices and distributed teams.",
    status: "Available",
  },
  {
    title: "Leave & Policy Management",
    description:
      "Configurable leave categories, approval workflows, and transparent holiday calendars that cut down manual back-and-forth.",
    status: "Available",
  },
  {
    title: "Employee Self-Service",
    description:
      "A dedicated workspace where employees can view records, submit leave requests, and stay updated without chasing spreadsheets.",
    status: "Available",
  },
  {
    title: "Payroll-Readiness Workflows",
    description:
      "Clean, structured attendance and leave summaries built to simplify monthly payroll preparation for HR and finance teams.",
    status: "Available",
  },
] as const;

export const TEKCHAT_MODULES = [
  {
    title: "WhatsApp Campaigns",
    description:
      "Send structured broadcast updates, product announcements, and follow-up campaigns through the WhatsApp Business API with clear audience control.",
    capabilities: [
      "Template-based broadcast campaigns",
      "Segmented customer outreach",
      "Scheduled messaging workflows",
    ],
    icon: "Megaphone" as const,
  },
  {
    title: "Automated Bots",
    description:
      "Handle common inquiries instantly, capture lead details, and route conversations to the right team member without manual delays.",
    capabilities: [
      "Automated greeting & FAQ flows",
      "Structured lead capture menus",
      "Smooth handoff to human agents",
    ],
    icon: "Bot" as const,
  },
  {
    title: "Delivery Tracking",
    description:
      "Monitor sent, delivered, and read statuses cleanly so sales and support teams always know what reached the customer.",
    capabilities: [
      "Real-time message status visibility",
      "Campaign performance summaries",
      "Failure alerts & retry awareness",
    ],
    icon: "CheckCheck" as const,
  },
  {
    title: "Workflow Integrations",
    description:
      "Connect WhatsApp messaging directly with Teksynk CRM, website forms, and n8n automation so every conversation stays synced.",
    capabilities: [
      "CRM conversation logging",
      "Webhook & API triggers",
      "Automated order & reminder alerts",
    ],
    icon: "Plug" as const,
  },
] as const;

export const TEKMEET_MODULES = [
  {
    title: "Digital Business Cards",
    description:
      "Share your contact details, company profile, and direct booking link instantly—with support for custom PVC and NFC cards for in-person networking.",
    capabilities: [
      "Custom branded digital profiles",
      "PVC / NFC card compatibility",
      "Instant contact saving for prospects",
    ],
    icon: "CreditCard" as const,
  },
  {
    title: "Meeting Scheduler",
    description:
      "Eliminate back-and-forth messaging. Let prospects book discovery calls and demos directly into open time slots that fit your team's schedule.",
    capabilities: [
      "Embedded booking links",
      "Availability & slot management",
      "Automated meeting confirmations",
    ],
    icon: "CalendarClock" as const,
  },
  {
    title: "Field Lead Capture",
    description:
      "Turn exhibitions, client visits, and networking events into structured leads instead of misplaced paper business cards.",
    capabilities: [
      "Quick mobile lead capture forms",
      "Event & representative attribution",
      "Ready to sync into your CRM",
    ],
    icon: "QrCode" as const,
  },
  {
    title: "Built for Sales Teams",
    description:
      "Give every sales representative a unified, modern identity that speeds up introductions and makes scheduling effortless.",
    capabilities: [
      "Consistent team card branding",
      "Fast mobile-first sharing",
      "Connected to Teksynk workflows",
    ],
    icon: "Users" as const,
  },
] as const;

export const PRODUCTS_OVERVIEW = [
  {
    slug: "teksynk-crm",
    name: "Teksynk CRM",
    tagline: "Complete sales automation",
    status: "Available",
    statusTone: "active" as const,
    description:
      "Built for growing businesses that need dependable control over incoming leads, active conversations, team follow-ups, and sales reporting—without bloated enterprise complexity.",
    href: "/products/teksynk-crm",
    icon: "Users" as const,
    highlights: [
      "Lead Management & Assignment",
      "Visual Sales Pipeline",
      "Communication & Follow-ups",
      "Reports & Integrations",
    ],
  },
  {
    slug: "teksynk-hrms",
    name: "Teksynk HRMS",
    tagline: "People & payroll, simplified",
    status: "Available",
    statusTone: "active" as const,
    description:
      "A people-operations platform built for clean workflows across attendance tracking, leave management, employee self-service, and payroll readiness.",
    href: "/products/teksynk-hrms",
    icon: "UserCog" as const,
    highlights: [
      "Attendance Tracking & Logs",
      "Leave & Policy Workflows",
      "Employee Self-Service",
      "Payroll-Readiness Summaries",
    ],
  },
  {
    slug: "tekchat",
    name: "TekChat",
    tagline: "WhatsApp Business automation",
    status: "Available",
    statusTone: "active" as const,
    description:
      "Automate customer outreach and support on WhatsApp with structured campaigns, intelligent routing bots, and clear delivery tracking integrated into your workflow.",
    href: "/products/tekchat",
    icon: "MessageCircle" as const,
    highlights: [
      "WhatsApp Broadcast Campaigns",
      "Automated Reply & Routing Bots",
      "Delivery & Read Tracking",
      "CRM & API Integrations",
    ],
  },
  {
    slug: "tekmeet",
    name: "TekMeet",
    tagline: "Meetings, made simple",
    status: "Available",
    statusTone: "active" as const,
    description:
      "An all-in-one digital business card (with custom PVC/NFC options), embedded meeting scheduler, and field lead capture platform built for modern B2B sales teams.",
    href: "/products/tekmeet",
    externalHref: "https://tekmeet.in",
    icon: "CalendarClock" as const,
    highlights: [
      "Digital & NFC Business Cards",
      "Embedded Meeting Scheduler",
      "Event & Field Lead Capture",
      "Sales Team Branding",
    ],
  },
] as const;
