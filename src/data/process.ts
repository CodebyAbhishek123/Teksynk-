export interface ProcessStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Understand",
    tagline: "We start with your business reality, not assumptions.",
    description:
      "We map your current workflows, operational bottlenecks, customer touchpoints, and growth goals so every technical decision solves a genuine business problem.",
    deliverables: ["Discovery workshop", "Workflow & bottleneck review", "Clear objective alignment"],
  },
  {
    step: "02",
    title: "Plan",
    tagline: "Scope, architecture, and milestones defined upfront.",
    description:
      "We translate business requirements into a structured roadmap covering system architecture, integration points, timeline milestones, and realistic priorities.",
    deliverables: ["Technical specification", "Project roadmap", "Integration plan"],
  },
  {
    step: "03",
    title: "Design",
    tagline: "Interfaces crafted for clarity, trust, and everyday use.",
    description:
      "We design cohesive visual systems, responsive layouts, and intuitive user flows—ensuring complex software feels effortless for both customers and internal teams.",
    deliverables: ["UI/UX wireframes", "Design system & components", "Responsive prototypes"],
  },
  {
    step: "04",
    title: "Develop",
    tagline: "Clean, modular engineering built to last.",
    description:
      "Our engineers build your application using proven modern stacks with strict code quality, security hygiene, responsive precision, and performance optimization.",
    deliverables: ["Frontend & backend build", "Database & API layer", "Quality testing"],
  },
  {
    step: "05",
    title: "Integrate",
    tagline: "Connecting the tools your team already depends on.",
    description:
      "We wire together CRMs, WhatsApp APIs, payment gateways, webhooks, and automated workflows so data flows reliably without duplicate manual entry.",
    deliverables: ["API & webhook setup", "Automation testing", "End-to-end validation"],
  },
  {
    step: "06",
    title: "Launch",
    tagline: "Controlled rollout with zero guesswork.",
    description:
      "We manage deployment, domain & SSL setup, monitoring checks, and practical team onboarding so your business transitions smoothly into production.",
    deliverables: ["Production deployment", "Live verification checks", "Team handover"],
  },
  {
    step: "07",
    title: "Support",
    tagline: "A long-term partner as your operations evolve.",
    description:
      "Post-launch, we remain available for ongoing maintenance, incremental enhancements, workflow adjustments, and scaling improvements as your business grows.",
    deliverables: ["Maintenance & monitoring", "Iterative enhancements", "Responsive technical support"],
  },
];
