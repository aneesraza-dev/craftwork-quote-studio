export type Service = {
  id: string;
  title: string;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "platforms",
    title: "Enterprise web platforms",
    summary:
      "Corporate sites, portals and intranets that serve many teams, regions and languages from one well-governed codebase.",
    points: [
      "Multi-site and multi-language structure",
      "Content management your editors can actually use",
      "Roles, approvals and single sign-on",
    ],
  },
  {
    id: "applications",
    title: "Custom web applications",
    summary:
      "Internal tools, customer portals and dashboards built around how your organisation really works.",
    points: [
      "Integration with your existing systems and APIs",
      "Complex workflows, permissions and reporting",
      "Built to be handed over and maintained",
    ],
  },
  {
    id: "modernisation",
    title: "Legacy modernisation",
    summary:
      "Move ageing systems to a modern stack step by step, without stopping the business while it happens.",
    points: [
      "Audit of the current system and its risks",
      "Phased migration with rollback plans",
      "Data moved safely and verified",
    ],
  },
  {
    id: "commerce",
    title: "E-commerce at scale",
    summary:
      "Storefronts and B2B ordering for large catalogues, many markets and heavy seasonal traffic.",
    points: [
      "Large catalogues and customer-specific pricing",
      "ERP, payment and warehouse integrations",
      "Checkout tuned for speed and reliability",
    ],
  },
  {
    id: "design-systems",
    title: "Design systems & front-end engineering",
    summary:
      "A shared library of interface building blocks so every team ships consistent, accessible screens faster.",
    points: [
      "Reusable, documented components",
      "Accessibility built in from the start",
      "Adoption support for your in-house teams",
    ],
  },
  {
    id: "assurance",
    title: "Performance, security & accessibility",
    summary:
      "Independent reviews of an existing site or application, with a prioritised list of fixes — and the hands to carry them out.",
    points: [
      "Speed and load testing",
      "Security review of code and configuration",
      "Accessibility audit against WCAG",
    ],
  },
  {
    id: "support",
    title: "Ongoing support & maintenance",
    summary:
      "A dedicated team that keeps your platform patched, monitored and improving after launch.",
    points: [
      "Monitoring and incident response",
      "Updates and dependency maintenance",
      "A steady stream of planned improvements",
    ],
  },
];

export type Project = {
  id: string;
  client: string;
  sector: string;
  title: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    id: "halvorsen",
    client: "Halvorsen Freight",
    sector: "Logistics",
    title: "Customer shipping portal",
    description:
      "One portal for booking, tracking and invoicing, replacing three separate tools and connecting directly to the dispatch system.",
    tags: ["Custom web application", "Integrations"],
  },
  {
    id: "meridian",
    client: "Meridian Mutual",
    sector: "Insurance",
    title: "Policy self-service",
    description:
      "A step-by-step move from a legacy policy system to a modern self-service site, with customer data migrated in phases.",
    tags: ["Legacy modernisation", "Accessibility"],
  },
  {
    id: "oakline",
    client: "Oakline Retail Group",
    sector: "Retail",
    title: "Storefront replatform",
    description:
      "A single storefront for several brands and markets, tied into the group's stock and order management.",
    tags: ["E-commerce at scale", "Performance"],
  },
  {
    id: "castellan",
    client: "Castellan Energy",
    sector: "Energy",
    title: "Field operations dashboard",
    description:
      "A live view of field work for planners and engineers, built on a shared design system used across the company.",
    tags: ["Design system", "Custom web application"],
  },
];

export const processSteps = [
  {
    title: "Discover",
    text: "We learn your goals, your systems and the people who have to sign off.",
  },
  {
    title: "Plan",
    text: "You get a clear scope, a delivery plan and a price before any work begins.",
  },
  {
    title: "Build",
    text: "We deliver in short stages you can review, test and steer as we go.",
  },
  {
    title: "Support",
    text: "After launch we stay on to maintain, monitor and keep improving.",
  },
];
