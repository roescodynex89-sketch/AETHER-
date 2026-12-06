import type { Metadata } from "next";
import { SimulatedDemoWorkspace } from "@/components/sections/SimulatedDemoWorkspace";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "AETHER — Interactive Demo",
  description:
    "Run a simulated AETHER Intelligence AI research workflow. Choose an example prompt or enter your own query to inspect structured findings and report output.",
};

export default function DemoPage() {
  return (
    <>
      {/* Demo Header */}
      <section
        data-aether-section="transparent"
        className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-16 pb-10 lg:pt-20 lg:pb-12"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-mono uppercase text-secondary">
              INTERACTIVE WORKSPACE // DEMO
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Experience AETHER Intelligence.
            </h1>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Run a simulated AI research workflow below. Choose an example
              prompt or enter your own query to inspect structured findings and
              report output.
            </p>
          </div>
          <Badge variant="status">SIMULATED MVP DEMO</Badge>
        </div>
      </section>

      {/* Full Interactive AI Research Interface */}
      <section
        data-aether-section="solid-dark"
        className="max-w-[1280px] mx-auto px-6 lg:px-8 pb-24 lg:pb-32"
      >
        <SimulatedDemoWorkspace variant="page" />
      </section>
    </>
  );
}
