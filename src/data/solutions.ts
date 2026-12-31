export interface SolutionUseCase {
  id: string;
  label: string;
  title: string;
  challenge: string;
  solution: string;
  systems: string[];
  impact: string;
}

export const SOLUTIONS: SolutionUseCase[] = [
  {
    id: "sales-leakage",
    label: "Sales Operations",
    title: "Eliminate missed leads and scattered follow-ups",
    challenge:
      "Inquiries arrive across website forms, WhatsApp, emails, and phone calls—leaving sales teams copying data into spreadsheets and forgetting timely follow-ups.",
    solution:
      "We connect every capture channel directly into Teksynk CRM with instant lead assignment, automated acknowledgments, structured pipeline stages, and scheduled follow-up reminders.",
    systems: ["Website Forms", "Teksynk CRM", "WhatsApp API", "Automation"],
    impact: "Faster first response times and full accountability from inquiry to close.",
  },
  {
    id: "manual-ops",
    label: "Workflow Automation",
    title: "Replace repetitive spreadsheet work with connected flows",
    challenge:
      "Operations teams spend hours every week exporting CSVs, reconciling order statuses, sending manual updates, and updating multiple disconnected tools.",
    solution:
      "Using n8n, REST APIs, and custom webhooks, we orchestrate automatic data syncing, notifications, document generation, and exception alerts across your business apps.",
    systems: ["n8n", "REST APIs", "Webhooks", "MySQL"],
    impact: "Fewer manual errors and hours reclaimed every week for high-value work.",
  },
  {
    id: "digital-storefront",
    label: "Digital Commerce",
    title: "Modernize product discovery and online ordering",
    challenge:
      "Slow or outdated websites make it difficult for buyers to browse catalogs, request quotes, or complete purchases smoothly on mobile devices.",
    solution:
      "We build high-speed corporate websites and e-commerce storefronts with clear catalog architecture, integrated payment flows, and real-time order alerts wired to your back office.",
    systems: ["Next.js", "Payment Gateways", "WhatsApp Updates", "CRM Sync"],
    impact: "Higher buyer confidence and a smoother path from discovery to paid order.",
  },
  {
    id: "custom-portals",
    label: "Internal Systems",
    title: "Give teams software built for their exact process",
    challenge:
      "Generic SaaS products rarely match specialized approvals, pricing tiers, vendor coordination, or multi-branch reporting requirements.",
    solution:
      "We architect tailored internal web applications, client portals, and customized modules that mirror your real operational rules with clean role-based access.",
    systems: ["React & TypeScript", "Node.js / Laravel", "MySQL", "Redis"],
    impact: "Clean operational visibility tailored to how your business actually works.",
  },
];

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  useCases: string[];
  icon:
    | "Store"
    | "Factory"
    | "Stethoscope"
    | "GraduationCap"
    | "Building2"
    | "Truck";
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "retail",
    name: "Retail",
    summary:
      "Connected online storefronts, inventory-aware catalogs, automated customer updates, and repeat-buyer follow-ups.",
    useCases: ["E-commerce storefronts", "WhatsApp order notifications", "Customer CRM"],
    icon: "Store",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    summary:
      "Streamlined B2B inquiry handling, distributor coordination, quote tracking, and custom operational dashboards.",
    useCases: ["Distributor portals", "Inquiry-to-quote CRM", "Workflow automation"],
    icon: "Factory",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    summary:
      "Accessible patient-facing websites, structured inquiry routing, appointment coordination, and reliable communication flows.",
    useCases: ["Service portals", "Appointment workflows", "Automated reminders"],
    icon: "Stethoscope",
  },
  {
    id: "education",
    name: "Education",
    summary:
      "Modern institutional websites, admission inquiry pipelines, counselor follow-ups, and connected communication channels.",
    useCases: ["Admission CRM pipelines", "Counselor follow-up queues", "Web portals"],
    icon: "GraduationCap",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    summary:
      "High-conversion property showcases backed by instant lead capture, site-visit scheduling, and disciplined sales pipelines.",
    useCases: ["Property showcase sites", "Site-visit follow-ups", "Lead source tracking"],
    icon: "Building2",
  },
  {
    id: "logistics",
    name: "Logistics",
    summary:
      "Operational clarity through custom tracking portals, automated status alerts, and integrated client communication.",
    useCases: ["Shipment status portals", "Automated alerts", "API integrations"],
    icon: "Truck",
  },
];
