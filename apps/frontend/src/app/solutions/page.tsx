import type { Metadata } from "next";
import { SectionShell } from "@/components/layout/SectionShell";
import { StickySplitSection } from "@/components/layout/StickySplitSection";
import { Button } from "@/components/ui/Button";
import { SurfaceCard } from "@/components/ui/Card";
import { SOLUTIONS_LIST } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "AETHER — Solutions",
  description:
    "How AI startups, research teams, businesses, automation agencies, and technology organizations apply AETHER Intelligence to structured inquiry.",
};

export default function SolutionsPage() {
  return (
    <>
      {/* Solutions Hero */}
      <section
        data-aether-section="transparent"
        className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-20 pb-16 lg:pt-28 lg:pb-24"
      >
        <div className="max-w-3xl flex flex-col gap-6">
          <span className="font-label text-label-mono uppercase text-secondary">
            SOLUTIONS // BY AUDIENCE
          </span>
          <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
            Intelligence for Every Industry.
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-prose">
            How AI startups, research teams, businesses, automation agencies,
            and technology organizations apply AETHER Intelligence to structured
            inquiry.
          </p>
        </div>
      </section>

      {/* Sticky Editorial Split-Screen: Problem / Solution by Audience */}
      <section
        data-aether-section="transparent"
        data-aether-motion="sticky-editorial"
        className="pb-24 lg:pb-32 max-w-[1280px] mx-auto px-6 lg:px-8"
      >
        <StickySplitSection
          left={
            <>
              <span className="font-label text-label-mono uppercase text-primary">
                AUDIENCE WORKFLOWS
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                Tailored to how your team reasons.
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Each audience faces distinct research bottlenecks. AETHER
                structures discovery, synthesis, and reporting around your
                operational workflow.
              </p>
            </>
          }
          right={SOLUTIONS_LIST.map((item) => (
            <SurfaceCard
              key={item.eyebrow}
              variant="translucent"
              className="flex flex-col gap-4"
            >
              <span className="font-label text-label-mono uppercase text-secondary">
                {item.eyebrow}
              </span>
              <h3 className="font-headline text-headline-sm text-on-surface-card">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-muted">
                {item.challenge}
              </p>
              <p className="font-body text-body-sm text-on-surface pt-3 border-t border-border-subtle">
                {item.solution}
              </p>
            </SurfaceCard>
          ))}
        />
      </section>

      {/* Solutions CTA */}
      <SectionShell
        polarity="solid-dark"
        border="t"
        padding="compact"
        innerClassName="flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Ready to test AETHER on your workflow?
          </h2>
          <p className="font-body text-body-md text-on-surface-muted">
            Explore the simulated research demo or speak with our team.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button href="/demo" variant="primary">
            <span>Experience Demo</span>
          </Button>
          <Button href="/contact" variant="secondary">
            <span>Contact Sales</span>
          </Button>
        </div>
      </SectionShell>
    </>
  );
}
