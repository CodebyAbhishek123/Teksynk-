export type ServiceId =
  | "website-development"
  | "e-commerce"
  | "custom-software"
  | "software-customization"
  | "crm-solutions"
  | "business-automation"
  | "integrations"
  | "ai-solutions";

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  highlights: string[];
  outcome: string;
  icon:
    | "Globe"
    | "ShoppingBag"
    | "Layers"
    | "SlidersHorizontal"
    | "Users"
    | "Workflow"
    | "Cable"
    | "Sparkles";
  bentoSpan: "wide" | "tall" | "standard";
  accentTheme: "blue" | "navy" | "sky" | "slate";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    number: "01",
    title: "Website Development",
    shortTitle: "Websites",
    tagline: "High-trust corporate sites built for speed, clarity, and conversion.",
    description:
      "We design and engineer responsive marketing websites, corporate portals, and landing systems tailored to your brand positioning and buyer journey—fast to load, easy to maintain, and structured for search visibility.",
    highlights: [
      "Custom responsive UI & editorial layouts",
      "Technical SEO & Core Web Vitals optimization",
      "CMS-ready architecture & analytics integration",
      "Lead capture forms wired directly to your CRM",
    ],
    outcome: "A digital presence that earns credibility and turns visitors into qualified inquiries.",
    icon: "Globe",
    bentoSpan: "wide",
    accentTheme: "blue",
  },
  {
    id: "e-commerce",
    number: "02",
    title: "E-commerce",
    shortTitle: "E-commerce",
    tagline: "Frictionless storefronts engineered for catalog scale and repeat orders.",
    description:
      "From product discovery and variant catalogs to secure Indian and global payment gateways, we build online stores that make buying simple while keeping inventory, shipping, and order notifications synchronized.",
    highlights: [
      "Structured catalogs & smart filtering",
      "Payment gateway & checkout integrations",
      "Order tracking, invoicing & inventory sync",
      "WhatsApp & email order updates",
    ],
    outcome: "Streamlined online selling with fewer abandoned checkouts and cleaner back-office ops.",
    icon: "ShoppingBag",
    bentoSpan: "standard",
    accentTheme: "sky",
  },
  {
    id: "custom-software",
    number: "03",
    title: "Custom Software",
    shortTitle: "Custom Software",
    tagline: "Purpose-built web and mobile systems shaped around how you operate.",
    description:
      "When off-the-shelf tools force awkward workarounds, we architect bespoke internal portals, SaaS platforms, customer dashboards, and operational applications designed for your exact rules, roles, and scale.",
    highlights: [
      "Full-stack web & mobile applications",
      "Role-based access & multi-team workflows",
      "Scalable APIs & relational data modeling",
      "Long-term maintainability & documentation",
    ],
    outcome: "Software that fits your business processes—instead of forcing your team to adapt.",
    icon: "Layers",
    bentoSpan: "tall",
    accentTheme: "navy",
  },
  {
    id: "software-customization",
    number: "04",
    title: "Software Customization",
    shortTitle: "Customization",
    tagline: "Extend, modernize, and connect the systems your team already relies on.",
    description:
      "Not every challenge requires starting from scratch. We audit, refine, and upgrade existing web applications and business tools—adding missing features, improving UX, resolving bottlenecks, and strengthening reliability.",
    highlights: [
      "New feature modules & workflow extensions",
      "Legacy UI refresh & mobile responsiveness",
      "Performance tuning & bug remediation",
      "Ongoing maintenance & technical support",
    ],
    outcome: "Higher return on existing software investments without disruptive migrations.",
    icon: "SlidersHorizontal",
    bentoSpan: "standard",
    accentTheme: "slate",
  },
  {
    id: "crm-solutions",
    number: "05",
    title: "CRM Solutions",
    shortTitle: "CRM Solutions",
    tagline: "Centralize leads, sales pipelines, follow-ups, and customer context.",
    description:
      "We deploy and tailor CRM systems—including our own Teksynk CRM—so sales teams never lose track of an inquiry. Every call, WhatsApp message, quote, and follow-up stays organized in one clear workspace.",
    highlights: [
      "Lead capture, assignment & qualification",
      "Visual sales pipelines & stage tracking",
      "Automated follow-up reminders & notes",
      "Real-time team performance & reports",
    ],
    outcome: "Consistent sales execution and clearer visibility across every open deal.",
    icon: "Users",
    bentoSpan: "standard",
    accentTheme: "blue",
  },
  {
    id: "business-automation",
    number: "06",
    title: "Business Automation",
    shortTitle: "Automation",
    tagline: "Eliminate repetitive manual tasks across sales, operations, and support.",
    description:
      "We map recurring bottlenecks—manual spreadsheet updates, delayed lead routing, copy-pasting order details, reminder chasing—and replace them with reliable automated workflows built with tools like n8n and custom webhooks.",
    highlights: [
      "Workflow orchestration with n8n & webhooks",
      "Automated lead routing & instant acknowledgments",
      "Scheduled reports, alerts & approval chains",
      "Reduced manual errors across departments",
    ],
    outcome: "Teams spend less time on busywork and more time serving customers.",
    icon: "Workflow",
    bentoSpan: "standard",
    accentTheme: "sky",
  },
  {
    id: "integrations",
    number: "07",
    title: "Integrations",
    shortTitle: "Integrations",
    tagline: "Unify disconnected tools into one connected operational ecosystem.",
    description:
      "Modern businesses rely on websites, CRMs, payment processors, messaging channels, and spreadsheets. We build secure REST API integrations and webhooks so data flows automatically and accurately across every platform.",
    highlights: [
      "WhatsApp Business & email API connectivity",
      "Payment gateway & webhook orchestration",
      "Custom REST API bridges between tools",
      "Reliable retry logic, logging & monitoring",
    ],
    outcome: "One synchronized source of truth with zero duplicate data entry.",
    icon: "Cable",
    bentoSpan: "standard",
    accentTheme: "slate",
  },
  {
    id: "ai-solutions",
    number: "08",
    title: "AI Solutions",
    shortTitle: "AI Solutions",
    tagline: "Practical AI integrations focused on real business utility.",
    description:
      "We help businesses adopt AI responsibly—connecting AI APIs to existing workflows for intelligent inquiry routing, document summarization, response drafting, knowledge retrieval, and faster customer assistance.",
    highlights: [
      "AI-assisted lead qualification & routing",
      "Smart drafting & workflow summarization",
      "API integration with existing business apps",
      "Human-in-the-loop controls & guardrails",
    ],
    outcome: "Faster turnaround times and smarter decision support without hype or complexity.",
    icon: "Sparkles",
    bentoSpan: "wide",
    accentTheme: "navy",
  },
];
