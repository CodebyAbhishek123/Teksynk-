export interface TechCategory {
  id: string;
  category: string;
  summary: string;
  items: { name: string; role: string }[];
  icon: "Code2" | "Smartphone" | "Workflow" | "Server";
}

/**
 * Verified technologies published by Teksynk (teksynk.com).
 */
export const TECHNOLOGY_CATEGORIES: TechCategory[] = [
  {
    id: "web-apps",
    category: "Web & Applications",
    summary:
      "Modern, maintainable application architectures chosen for speed, type safety, and long-term reliability.",
    icon: "Code2",
    items: [
      { name: "React", role: "Interactive UI architecture" },
      { name: "Next.js", role: "Full-stack web & SEO performance" },
      { name: "TypeScript", role: "Type-safe maintainable codebases" },
      { name: "Node.js", role: "Scalable backend services & APIs" },
      { name: "Laravel", role: "Robust business web applications" },
    ],
  },
  {
    id: "mobile",
    category: "Mobile",
    summary:
      "Cross-platform mobile experiences and installable web applications designed for teams and customers on the move.",
    icon: "Smartphone",
    items: [
      { name: "React Native", role: "Cross-platform mobile apps" },
      { name: "Progressive Web Apps", role: "Installable fast web experiences" },
    ],
  },
  {
    id: "integrations-automation",
    category: "Integrations & Automation",
    summary:
      "Reliable automation layers that connect your website, messaging, payments, and AI workflows cleanly.",
    icon: "Workflow",
    items: [
      { name: "n8n", role: "Workflow automation orchestration" },
      { name: "WhatsApp APIs", role: "Business messaging & updates" },
      { name: "Payment Gateways", role: "Secure online checkout flows" },
      { name: "Webhooks", role: "Real-time event synchronization" },
      { name: "AI APIs", role: "Practical intelligent workflows" },
    ],
  },
  {
    id: "data-infrastructure",
    category: "Data & Infrastructure",
    summary:
      "Dependable storage, API foundations, and containerized cloud environments built for stable production workloads.",
    icon: "Server",
    items: [
      { name: "MySQL", role: "Structured relational databases" },
      { name: "Redis", role: "Caching & fast state handling" },
      { name: "REST APIs", role: "Clean system interoperability" },
      { name: "Cloud / Linux", role: "Reliable server hosting" },
      { name: "Docker", role: "Consistent containerized deployments" },
    ],
  },
];
