import { AetherIcon } from "@/components/ui/AetherIcon";
import { Button } from "@/components/ui/Button";
import { PRICING_TIERS } from "@/lib/data/pricing";

interface PricingGridProps {
  headingLevel?: "h2" | "h3";
  priceAlignment?: "baseline" | "center";
}

export function PricingGrid({
  headingLevel = "h3",
  priceAlignment = "baseline",
}: PricingGridProps) {
  const TierHeading = headingLevel;
  const alignClass =
    priceAlignment === "center" ? "items-center" : "items-baseline";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
      {PRICING_TIERS.map((tier) => {
        const isRecommended = Boolean(tier.recommended);
        const cardClass = isRecommended
          ? "h-full bg-surface-card/95 backdrop-blur-sm border border-primary rounded-md p-7 flex flex-col justify-between gap-6"
          : "h-full bg-surface-card/90 backdrop-blur-sm border border-border-subtle rounded-md p-7 flex flex-col justify-between gap-6";
        const badgeColor = isRecommended
          ? "text-primary"
          : tier.accent === "secondary"
            ? "text-secondary"
            : "text-on-surface-muted";
        const featureTextColor = isRecommended
          ? "text-on-surface"
          : "text-on-surface-muted";
        const checkColor = isRecommended ? "text-primary" : "text-secondary";

        return (
          <article key={tier.id} className={cardClass}>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <TierHeading className="font-headline text-headline-sm text-on-surface-card">
                  {tier.name}
                </TierHeading>
                <span
                  className={`font-label text-label-mono ${
                    tier.id === "starter" ? "text-on-surface-muted" : badgeColor
                  }`}
                >
                  {tier.badge}
                </span>
              </div>

              <div className={`flex ${alignClass} gap-2`}>
                <span className="font-display text-display-lg-mobile md:text-display-lg text-on-surface tabular-nums">
                  {tier.price}
                </span>
                {tier.period ? (
                  <span className="font-body text-body-sm text-on-surface-muted">
                    {tier.period}
                  </span>
                ) : null}
              </div>

              <p className="font-body text-body-sm text-on-surface-muted">
                {tier.description}
              </p>

              <ul className="flex flex-col gap-2.5 pt-4 border-t border-border-subtle">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-center gap-2.5 font-body text-body-sm ${featureTextColor}`}
                  >
                    <AetherIcon name="check" className={checkColor} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button
              href={tier.ctaHref}
              variant={isRecommended ? "primary" : "secondary"}
              className="w-full"
            >
              <span>{tier.ctaLabel}</span>
            </Button>
          </article>
        );
      })}
    </div>
  );
}
