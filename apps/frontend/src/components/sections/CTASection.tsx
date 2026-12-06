import { AetherIcon } from "@/components/ui/AetherIcon";
import { Button } from "@/components/ui/Button";

interface CTASectionProps {
  eyebrow: string;
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref: string;
  primaryWithIcon?: boolean;
  secondaryLabel: string;
  secondaryHref: string;
  paddingClass?: string;
}

export function CTASection({
  eyebrow,
  title,
  description,
  primaryLabel,
  primaryHref,
  primaryWithIcon = false,
  secondaryLabel,
  secondaryHref,
  paddingClass = "p-10 lg:p-16",
}: CTASectionProps) {
  return (
    <div
      className={`rounded-lg bg-surface-card/90 backdrop-blur-md border border-border-subtle ${paddingClass} flex flex-col items-start gap-6`}
    >
      <span className="font-label text-label-mono uppercase text-secondary">
        {eyebrow}
      </span>
      <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance max-w-2xl">
        {title}
      </h2>
      {description ? (
        <p className="font-body text-body-lg text-on-surface-muted text-pretty max-w-prose">
          {description}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <Button
          href={primaryHref}
          variant={primaryWithIcon ? "with-icon" : "primary"}
        >
          {primaryWithIcon ? <AetherIcon name="arrow_forward" /> : null}
          <span>{primaryLabel}</span>
        </Button>

        <Button href={secondaryHref} variant="secondary">
          <span>{secondaryLabel}</span>
        </Button>
      </div>
    </div>
  );
}
