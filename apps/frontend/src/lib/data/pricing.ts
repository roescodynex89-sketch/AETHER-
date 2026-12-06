import type { PricingComparisonRow, PricingTier } from "@/types";

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    badge: "INDIVIDUALS",
    price: "$29",
    period: "/ month",
    description:
      "For solo researchers, founders, and early builders exploring structured AI synthesis.",
    features: [
      "AI Research & Intelligent Search",
      "Up to 50 research briefs / month (illustrative)",
      "Standard Report Generation",
    ],
    ctaLabel: "Start with Starter",
    ctaHref: "/contact",
    recommended: false,
    accent: "secondary",
  },
  {
    id: "professional",
    name: "Professional",
    badge: "RECOMMENDED",
    price: "$79",
    period: "/ month",
    description:
      "For AI startups, agencies, and research teams running continuous intelligence workflows.",
    features: [
      "All Starter capabilities + Data Analysis",
      "Up to 250 research briefs / month (illustrative)",
      "Workflow Intelligence & Shared Workspaces",
    ],
    ctaLabel: "Choose Professional",
    ctaHref: "/contact",
    recommended: true,
    accent: "primary",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "ORGANIZATIONS",
    price: "Custom",
    description:
      "For technology organizations requiring dedicated governance, custom source connectors, and team-wide deployment.",
    features: [
      "Custom usage limits (illustrative)",
      "Access-aware retrieval & audit trails",
      "Dedicated onboarding & architecture support",
    ],
    ctaLabel: "Contact Sales",
    ctaHref: "/contact",
    recommended: false,
    accent: "secondary",
  },
];

export const PRICING_COMPARISON_ROWS: PricingComparisonRow[] = [
  {
    capability: "AI Research & Intelligent Search",
    starter: "Included",
    professional: "Included",
    enterprise: "Included",
  },
  {
    capability: "Data Analysis & AI Insights",
    starter: "Core",
    professional: "Full Suite",
    enterprise: "Full Suite + Custom",
  },
  {
    capability: "Report Generation",
    starter: "Standard Briefs",
    professional: "Team Templates",
    enterprise: "Custom Schemas",
  },
  {
    capability: "Workflow Intelligence",
    starter: "—",
    professional: "Shared Workflows",
    enterprise: "Governed Pipelines",
  },
  {
    capability: "Monthly Brief Limit (Illustrative)",
    starter: "50 / month",
    professional: "250 / month",
    enterprise: "Custom",
  },
];
