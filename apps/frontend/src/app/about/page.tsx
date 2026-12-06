import type { Metadata } from "next";
import { SectionShell } from "@/components/layout/SectionShell";
import { Button } from "@/components/ui/Button";
import { ABOUT_PRINCIPLES } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "AETHER — About",
  description:
    "AETHER was created to make advanced AI research technology understandable, verifiable, and purposeful for teams solving complex problems.",
};

export default function AboutPage() {
  return (
    <>
      {/* About Hero */}
      <section
        data-aether-section="transparent"
        className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-20 pb-16 lg:pt-28 lg:pb-24"
      >
        <div className="max-w-3xl flex flex-col gap-6">
          <span className="font-label text-label-mono uppercase text-secondary">
            ABOUT // AETHER
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
            Clarity and trust in every research cycle.
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-prose">
            AETHER was created to make advanced AI research technology
            understandable, verifiable, and purposeful for teams solving complex
            problems.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <SectionShell
        polarity="solid-dark"
        border="y"
        padding="md"
        innerClassName="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <article className="p-8 rounded-md bg-surface-card border border-border-subtle flex flex-col gap-4">
          <span className="font-label text-label-mono uppercase text-primary">
            01 // MISSION
          </span>
          <h2 className="font-headline text-headline-md text-on-surface">
            Transform information into clarity.
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Help builders, analysts, and research organizations move from
            fragmented documents to structured, source-linked intelligence
            without sacrificing rigor.
          </p>
        </article>

        <article className="p-8 rounded-md bg-surface-card border border-border-subtle flex flex-col gap-4">
          <span className="font-label text-label-mono uppercase text-secondary">
            02 // VISION
          </span>
          <h2 className="font-headline text-headline-md text-on-surface">
            Trustworthy AI research systems.
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Build digital intelligence tools that feel calm, transparent, and
            inspectable—elevating human judgment rather than obscuring it.
          </p>
        </article>
      </SectionShell>

      {/* Brand Philosophy & Technology Principles */}
      <SectionShell
        polarity="transparent"
        padding="lg"
        className="flex flex-col gap-12"
      >
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-label text-label-mono uppercase text-primary">
            03 // PRINCIPLES
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Technology principles that guide AETHER.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ABOUT_PRINCIPLES.map((principle) => (
            <div
              key={principle.eyebrow}
              className="p-6 rounded-md bg-surface-card/90 backdrop-blur-sm border border-border-subtle flex flex-col gap-3"
            >
              <span
                className={`font-label text-label-mono ${
                  principle.accent === "primary"
                    ? "text-primary"
                    : "text-secondary"
                }`}
              >
                {principle.eyebrow}
              </span>
              <h3 className="font-title text-title-lg text-on-surface">
                {principle.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap items-center gap-4">
          <Button href="/demo" variant="primary">
            <span>Experience Demo</span>
          </Button>
          <Button href="/contact" variant="secondary">
            <span>Contact AETHER</span>
          </Button>
        </div>
      </SectionShell>
    </>
  );
}
