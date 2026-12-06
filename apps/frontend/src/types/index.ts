export type AccentColor = "primary" | "secondary";

export type AetherIconName =
  | "neurology"
  | "manage_search"
  | "analytics"
  | "description"
  | "lightbulb"
  | "account_tree"
  | "bolt"
  | "hub"
  | "verified"
  | "layers"
  | "check_circle"
  | "sync"
  | "arrow_forward"
  | "south"
  | "menu"
  | "check"
  | "north_east";

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: NavItem[];
}

export interface CapabilityItem {
  title: string;
  description: string;
  icon: AetherIconName;
  accent: AccentColor;
}

export interface SolutionItem {
  eyebrow: string;
  title: string;
  description: string;
  challenge: string;
  solution: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: AetherIconName;
  accent: AccentColor;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  accent: AccentColor;
}

export interface ProductEngineItem {
  eyebrow: string;
  title: string;
  description: string;
  statusLabel: string;
  statusTag: string;
  statusSummary: string;
  accent: AccentColor;
}

export interface PrincipleItem {
  eyebrow: string;
  title: string;
  description: string;
  accent: AccentColor;
}

export interface PricingTier {
  id: "starter" | "professional" | "enterprise";
  name: string;
  badge: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  recommended?: boolean;
  accent: AccentColor;
}

export interface PricingComparisonRow {
  capability: string;
  starter: string;
  professional: string;
  enterprise: string;
}

export type DemoSampleKey = "retrieval" | "agents" | "reports";

export interface DemoSample {
  key: DemoSampleKey;
  shortLabel: string;
  prompt: string;
  title: string;
  summary: string;
  insight1: string;
  insight2: string;
}
