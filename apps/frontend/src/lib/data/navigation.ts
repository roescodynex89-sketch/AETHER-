import type { FooterColumn, NavItem } from "@/types";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Product", href: "/product" },
  { label: "Solutions", href: "/solutions" },
  { label: "Demo", href: "/demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "PRODUCT",
    links: [
      { label: "AETHER Intelligence", href: "/product" },
      { label: "Capabilities", href: "/#capabilities" },
      { label: "Interactive Demo", href: "/demo" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "Solutions", href: "/solutions" },
      { label: "About AETHER", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const PLACEHOLDER_CONTACT = {
  email: "contact@aether-intelligence.example",
  location: "San Francisco, CA — Research & Product",
  footerLocation: "SAN FRANCISCO // RESEARCH",
} as const;
