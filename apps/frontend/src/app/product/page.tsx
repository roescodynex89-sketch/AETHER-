import type { Metadata } from "next";
import { SectionShell } from "@/components/layout/SectionShell";
import { CTASection } from "@/components/sections/CTASection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { PRODUCT_ENGINES } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "AETHER — Product",
  description:
    "Explore AETHER Intelligence: an AI-powered research and intelligence platform engineered to synthesize distributed sources into verifiable findings and decision-ready reports.",
};

export default function ProductPage() {
  return (
    <>
      {/* Product Hero */}
      <section
        data-aether-section="transparent"
        className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-20 pb-20 lg:pt-28 lg:pb-24"
      >
        <div className="max-w-3xl flex flex-col gap-6">
          <Badge variant="hero-pill">AETHER INTELLIGENCE // PRODUCT</Badge>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
            AETHER Intelligence.
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-prose">
            An AI-powered research and intelligence platform engineered to
            synthesize distributed sources into verifiable findings, structured
            analysis, and decision-ready reports.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="/demo" variant="primary">
              <span>Experience Demo</span>
            </Button>
            <Button href="/pricing" variant="secondary">
              <span>View Pricing</span>
            </Button>
          </div>
        </div>
      </section>

      {/* Product Overview */}
      <SectionShell
        polarity="solid-dark"
        border="y"
        padding="md"
        innerClassName="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
      >
        <div className="lg:col-span-4">
          <span className="font-label text-label-mono uppercase text-primary">
            01 // OVERVIEW
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-3 text-balance">
            One environment for inquiry, synthesis, and reporting.
          </h2>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="p-6 rounded-md bg-surface-card border border-border-subtle flex flex-col gap-3">
            <span className="font-label text-label-mono uppercase text-secondary">
              SOURCE TRACEABILITY
            </span>
            <h3 className="font-title text-title-lg text-on-surface">
              Grounded Evidence
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted">
              Every synthesized insight links back to the exact underlying
              passages and documents in your research corpus.
            </p>
          </div>

          <div className="p-6 rounded-md bg-surface-card border border-border-subtle flex flex-col gap-3">
            <span className="font-label text-label-mono uppercase text-primary">
              STRUCTURED OUTPUT
            </span>
            <h3 className="font-title text-title-lg text-on-surface">
              Repeatable Clarity
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted">
              Move beyond conversational chat logs with consistent briefs,
              comparison matrices, and executive summaries.
            </p>
          </div>
        </div>
      </SectionShell>

      {/* Deep-Dive Capabilities (Five Core Research Engines) */}
      <SectionShell
        polarity="transparent"
        padding="lg"
        className="flex flex-col gap-16"
      >
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-mono uppercase text-secondary">
            02 // CAPABILITIES
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Built around five core research engines.
          </h2>
        </div>

        <div className="flex flex-col gap-8">
          {PRODUCT_ENGINES.map((engine) => {
            const primaryAccent = engine.accent === "primary";
            return (
              <article
                key={engine.eyebrow}
                className="bg-surface-card/90 backdrop-blur-sm border border-border-subtle rounded-lg p-7 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-6 flex flex-col gap-3">
                  <span
                    className={`font-label text-label-mono uppercase ${
                      primaryAccent ? "text-primary" : "text-secondary"
                    }`}
                  >
                    {engine.eyebrow}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {engine.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-muted">
                    {engine.description}
                  </p>
                </div>

                <div className="lg:col-span-6 p-5 rounded-md bg-surface border border-border-subtle flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-label text-label-mono ${
                        primaryAccent ? "text-secondary" : "text-primary"
                      }`}
                    >
                      {engine.statusLabel}
                    </span>
                    <span className="font-label text-label-mono text-on-surface-muted">
                      {engine.statusTag}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {engine.statusSummary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </SectionShell>

      {/* Product CTA */}
      <section
        data-aether-section="transparent"
        className="pb-24 lg:pb-32 max-w-[1280px] mx-auto px-6 lg:px-8"
      >
        <CTASection
          eyebrow="03 // NEXT STEP"
          title="See AETHER Intelligence in action."
          primaryLabel="Experience Demo"
          primaryHref="/demo"
          secondaryLabel="Contact Sales"
          secondaryHref="/contact"
          paddingClass="p-10 lg:p-14"
        />
      </section>
    </>
  );
}
