import type { Metadata } from "next";
import { SectionShell } from "@/components/layout/SectionShell";
import { PlanComparisonTable } from "@/components/sections/PlanComparisonTable";
import { PricingGrid } from "@/components/sections/PricingGrid";

export const metadata: Metadata = {
  title: "AETHER — Pricing",
  description:
    "Transparent illustrative MVP pricing plans for Starter, Professional, and Enterprise research workflows with AETHER Intelligence.",
};

export default function PricingPage() {
  return (
    <>
      {/* Pricing Hero */}
      <section
        data-aether-section="transparent"
        className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-20 pb-12 lg:pt-28 lg:pb-16"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-2xl">
            <span className="font-label text-label-mono uppercase text-primary">
              PRICING // SUBSCRIPTION PLANS
            </span>
            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
              Transparent plans for every stage.
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              All pricing and usage limits below are illustrative placeholders
              for the AETHER Intelligence MVP.
            </p>
          </div>
          <span className="font-label text-label-mono uppercase text-secondary">
            ILLUSTRATIVE MVP PRICING
          </span>
        </div>
      </section>

      {/* Three Pricing Cards */}
      <section
        data-aether-section="transparent"
        className="max-w-[1280px] mx-auto px-6 lg:px-8 pb-20 lg:pb-28"
      >
        <PricingGrid headingLevel="h2" priceAlignment="center" />
      </section>

      {/* Feature Comparison Table */}
      <SectionShell
        polarity="solid-dark"
        border="t"
        padding="md"
        innerClassName="flex flex-col gap-8"
      >
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-mono uppercase text-secondary">
            PLAN COMPARISON
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Capability breakdown across plans
          </h2>
        </div>

        <PlanComparisonTable />
      </SectionShell>
    </>
  );
}
