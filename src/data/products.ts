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
    title: "Attendance Tracking Vision",
    description:
      "A streamlined approach to daily attendance visibility, shift logs, and exception tracking designed for growing offices and distributed teams.",
    status: "Planned",
  },
  {
    title: "Leave & Policy Management",
    description:
      "Configurable leave categories, approval workflows, and transparent holiday calendars that cut down manual back-and-forth.",
    status: "Planned",
  },
  {
    title: "Employee Self-Service",
    description:
      "A dedicated workspace where employees can view records, submit leave requests, and stay updated without chasing spreadsheets.",
    status: "Planned",
  },
  {
    title: "Payroll-Readiness Workflows",
    description:
      "Clean, structured attendance and leave summaries intended to simplify monthly payroll preparation for HR and finance teams.",
    status: "Planned",
  },
] as const;

export const PRODUCTS_OVERVIEW = [
  {
    slug: "teksynk-crm",
    name: "Teksynk CRM",
    status: "Available",
    statusTone: "active" as const,
    tagline: "Structured lead management, sales pipelines, and follow-up clarity.",
    description:
      "Built for growing businesses that need dependable control over incoming leads, active conversations, team follow-ups, and sales reporting—without bloated enterprise complexity.",
    href: "/products/teksynk-crm",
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
    status: "Planned Product",
    statusTone: "planned" as const,
    tagline: "Next-generation workforce and people operations—currently in planning.",
    description:
      "Teksynk HRMS is a planned addition to the Teksynk product ecosystem, focused on bringing clean workflows to attendance, leave management, employee self-service, and payroll readiness.",
    href: "/products/teksynk-hrms",
    highlights: [
      "Planned: Attendance visibility",
      "Planned: Leave workflows",
      "Planned: Employee self-service",
      "Planned: Payroll readiness",
    ],
  },
] as const;
