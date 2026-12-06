import type { Metadata } from "next";
import { ScrollProgressReadout } from "@/components/animations/ScrollProgressReadout";
import { SectionShell } from "@/components/layout/SectionShell";
import { StickySplitSection } from "@/components/layout/StickySplitSection";
import { ContactForm } from "@/components/sections/ContactForm";
import { CTASection } from "@/components/sections/CTASection";
import { PricingGrid } from "@/components/sections/PricingGrid";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { SimulatedDemoWorkspace } from "@/components/sections/SimulatedDemoWorkspace";
import { AetherIcon } from "@/components/ui/AetherIcon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SurfaceCard } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BENEFITS_LIST,
  CORE_CAPABILITIES,
  SOLUTIONS_LIST,
  VISION_PILLARS,
  WORKFLOW_STEPS,
} from "@/lib/data/content";
import { PLACEHOLDER_CONTACT } from "@/lib/data/navigation";

export const metadata: Metadata = {
  title: "AETHER — Intelligence Beyond Information",
  description:
    "Transform complex information into clarity, insights, and intelligent decisions with AETHER Intelligence.",
};

export default function HomePage() {
  return (
    <>
      {/* Section 02: Hero (Type A — Transparent Spatial Section) */}
      <section
        data-aether-section="transparent"
        data-aether-motion="hero-spatial"
        className="relative min-h-[88vh] flex flex-col justify-between max-w-[1280px] mx-auto px-6 lg:px-8 pt-20 pb-14 lg:pt-28 lg:pb-16"
      >
        <div className="max-w-3xl flex flex-col gap-6">
          <Badge variant="hero-pill">AETHER INTELLIGENCE // PLATFORM</Badge>

          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
            Intelligence Beyond Information.
          </h1>

          <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-prose">
            Transform complex information into clarity, insights, and
            intelligent decisions.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="/product" variant="primary">
              <span>Explore AETHER</span>
            </Button>
            <Button href="/demo" variant="secondary">
              <span>Experience Demo</span>
            </Button>
          </div>
        </div>

        <div className="pt-16 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle/70">
          <div className="flex items-center gap-3">
            <AetherIcon name="south" className="text-secondary" />
            <span className="font-label text-label-mono uppercase text-on-surface-muted">
              SCROLL TO EXPLORE SPATIAL SYSTEM
            </span>
          </div>
          <div className="flex items-center gap-6">
            <ScrollProgressReadout />
          </div>
        </div>
      </section>

      {/* Section 03: Brand Introduction (Type A — Transparent Spatial Section) */}
      <SectionShell
        id="product"
        polarity="transparent"
        padding="lg"
        motionTag="editorial-intro"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="font-label text-label-mono uppercase text-primary">
              01 // THE VISION
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6">
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Built for teams that reason across vast, fragmented knowledge.
            </h2>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-prose">
              AETHER Intelligence is an AI-powered research and intelligence
              platform designed to bring structure, traceability, and speed to
              complex inquiry. Instead of returning raw links or unverified
              summaries, AETHER synthesizes primary sources into verifiable
              findings, structured analysis, and decision-ready reports.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-border-subtle/70">
              {VISION_PILLARS.map((pillar) => (
                <div key={pillar.label} className="flex flex-col gap-1.5">
                  <span className="font-label text-label-mono uppercase text-secondary">
                    {pillar.label}
                  </span>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Section 04: Product Showcase (Type B — Solid Dark Section) */}
      <SectionShell
        id="showcase"
        polarity="solid-dark"
        border="y"
        padding="lg"
        motionTag="workspace-tabs"
      >
        <ProductShowcase />
      </SectionShell>

      {/* Section 05: Capabilities (Type B — Solid Dark Section) */}
      <SectionShell
        id="capabilities"
        polarity="solid-dark"
        border="b"
        padding="lg"
        innerClassName="flex flex-col gap-12"
      >
        <SectionHeading
          eyebrow="03 // CORE CAPABILITIES"
          eyebrowAccent="primary"
          title="Six pillars of the AETHER Intelligence platform."
          titleToken="headline-lg"
          className="max-w-2xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {CORE_CAPABILITIES.map((cap) => (
            <SurfaceCard
              key={cap.title}
              variant="elevated"
              className="h-full flex flex-col gap-4"
            >
              <header className="flex items-center justify-between gap-3">
                <h3 className="font-title text-title-lg text-on-surface-card">
                  {cap.title}
                </h3>
                <AetherIcon
                  name={cap.icon}
                  className={
                    cap.accent === "primary" ? "text-primary" : "text-secondary"
                  }
                />
              </header>
              <p className="font-body text-body-md text-on-surface-muted">
                {cap.description}
              </p>
            </SurfaceCard>
          ))}
        </div>
      </SectionShell>

      {/* Section 06: Solutions (Type A — Sticky Editorial Split-Screen) */}
      <SectionShell
        id="solutions"
        polarity="transparent"
        padding="lg"
        motionTag="sticky-editorial"
      >
        <StickySplitSection
          left={
            <>
              <span className="font-label text-label-mono uppercase text-secondary">
                SOLUTIONS
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Intelligence for Every Industry.
              </h2>
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                AETHER adapts to how modern builders, analysts, and technology
                organizations turn raw information into structured clarity.
              </p>
            </>
          }
          right={SOLUTIONS_LIST.map((solution) => (
            <SurfaceCard
              key={solution.eyebrow}
              variant="action"
              className="flex flex-col gap-4"
            >
              <span className="font-label text-label-mono uppercase text-secondary">
                {solution.eyebrow}
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface-card">
                {solution.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {solution.description}
              </p>
            </SurfaceCard>
          ))}
        />
      </SectionShell>

      {/* Section 07: Benefits (Type B — Sticky Editorial Split-Screen) */}
      <SectionShell
        id="benefits"
        polarity="solid-dark"
        border="y"
        padding="lg"
        motionTag="sticky-editorial"
      >
        <StickySplitSection
          left={
            <>
              <span className="font-label text-label-mono uppercase text-primary">
                BENEFITS
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                From Information to Intelligence.
              </h2>
              <p className="font-body text-body-lg text-on-surface-muted text-pretty">
                Designed to replace fragmented research tabs and manual
                synthesis with a disciplined, transparent intelligence workflow.
              </p>
            </>
          }
          right={BENEFITS_LIST.map((benefit) => (
            <SurfaceCard
              key={benefit.title}
              variant="solid"
              className="flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-headline-sm text-on-surface-card">
                  {benefit.title}
                </h3>
                <AetherIcon
                  name={benefit.icon}
                  className={
                    benefit.accent === "primary"
                      ? "text-primary"
                      : "text-secondary"
                  }
                />
              </div>
              <p className="font-body text-body-md text-on-surface-muted">
                {benefit.description}
              </p>
            </SurfaceCard>
          ))}
        />
      </SectionShell>

      {/* Section 08: How It Works (Type A — Transparent Spatial Section) */}
      <SectionShell
        id="how-it-works"
        polarity="transparent"
        padding="lg"
        motionTag="workflow-step"
        className="flex flex-col gap-12"
      >
        <SectionHeading
          eyebrow="04 // HOW IT WORKS"
          eyebrowAccent="secondary"
          title="Three steps from raw sources to structured intelligence."
          titleToken="headline-lg"
          className="max-w-2xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {WORKFLOW_STEPS.map((item) => (
            <SurfaceCard
              key={item.step}
              variant="translucent"
              className="h-full flex flex-col gap-4"
            >
              <span
                className={`font-label text-label-mono ${
                  item.accent === "primary" ? "text-primary" : "text-secondary"
                }`}
              >
                {item.step}
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface-card">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {item.description}
              </p>
            </SurfaceCard>
          ))}
        </div>
      </SectionShell>

      {/* Section 09: Interactive AI Demo (Type B — Solid Dark Section) */}
      <SectionShell
        id="demo"
        polarity="solid-dark"
        border="y"
        padding="lg"
        motionTag="interactive-demo"
        innerClassName="flex flex-col gap-10"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="05 // INTERACTIVE DEMO"
            eyebrowAccent="secondary"
            title="Experience AETHER Intelligence"
            titleToken="headline-lg"
            description="Test a simulated AI research workflow. Enter a research prompt or choose an example below to inspect how AETHER structures findings and reports."
            className="max-w-2xl"
          />
          <Badge variant="status">SIMULATED MVP DEMO</Badge>
        </div>

        <SimulatedDemoWorkspace variant="home" />
      </SectionShell>

      {/* Section 10: Pricing (Type A — Transparent Spatial Section) */}
      <SectionShell
        id="pricing"
        polarity="transparent"
        padding="lg"
        className="flex flex-col gap-12"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="06 // PRICING"
            eyebrowAccent="primary"
            title="Transparent plans for every stage of research."
            titleToken="headline-lg"
            description="Choose the workspace tier that fits your team. Pricing and usage limits below are illustrative placeholders for the MVP."
            className="max-w-2xl"
          />
          <span className="font-label text-label-mono uppercase text-on-surface-muted">
            ILLUSTRATIVE MVP PRICING
          </span>
        </div>

        <PricingGrid headingLevel="h3" priceAlignment="baseline" />
      </SectionShell>

      {/* Section 11: About AETHER (Type B — Solid Dark Section) */}
      <SectionShell
        id="about"
        polarity="solid-dark"
        border="y"
        padding="lg"
        innerClassName="flex flex-col gap-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="font-label text-label-mono uppercase text-secondary">
              07 // ABOUT AETHER
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Clarity and trust in every research cycle.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              AETHER was conceived to bridge the gap between raw AI capability
              and disciplined human judgment. Our focus is making advanced
              research intelligence understandable, verifiable, and calm to
              operate.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-border-subtle">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-mono uppercase text-primary">
                  MISSION
                </span>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Transform complex, fragmented information into structured
                  insights that teams can inspect, verify, and act upon.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-mono uppercase text-secondary">
                  TECHNOLOGY PRINCIPLES
                </span>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Source traceability by default, deterministic report
                  structure, and restrained interfaces that prioritize thinking
                  over noise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </SectionShell>

      {/* Section 12: Contact (Type A — Transparent Spatial Section) */}
      <SectionShell id="contact" polarity="transparent" padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-mono uppercase text-primary">
              08 // CONTACT
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Start a conversation with AETHER.
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Request a guided walkthrough of AETHER Intelligence, discuss
              enterprise workflows, or share your research requirements.
            </p>
            <div className="pt-4 border-t border-border-subtle flex flex-col gap-2">
              <span className="font-label text-label-mono uppercase text-secondary">
                DIRECT CONTACT (PLACEHOLDER)
              </span>
              <span className="font-body text-body-sm text-on-surface">
                {PLACEHOLDER_CONTACT.email}
              </span>
              <span className="font-body text-body-sm text-on-surface-muted">
                {PLACEHOLDER_CONTACT.location}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm messageRows={4} idPrefix="home-contact" />
          </div>
        </div>
      </SectionShell>

      {/* Section 13: Final CTA (Type A — Transparent Spatial Section) */}
      <SectionShell id="cta" polarity="transparent" padding="lg">
        <CTASection
          eyebrow="09 // GET STARTED"
          title="Make Intelligence Your Advantage."
          description="Explore AETHER Intelligence and see how structured AI research transforms complex information into clarity."
          primaryLabel="Get Started"
          primaryHref="/contact"
          primaryWithIcon
          secondaryLabel="Experience Demo"
          secondaryHref="/demo"
        />
      </SectionShell>
    </>
  );
}
