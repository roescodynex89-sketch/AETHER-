import Link from "next/link";
import type { ReactNode } from "react";
import { AetherIcon } from "./AetherIcon";

interface SurfaceCardProps {
  children: ReactNode;
  variant?: "elevated" | "action" | "translucent" | "solid";
  className?: string;
}

export function SurfaceCard({
  children,
  variant = "elevated",
  className = "",
}: SurfaceCardProps) {
  const variantClasses: Record<NonNullable<SurfaceCardProps["variant"]>, string> =
    {
      elevated:
        "bg-surface-card border border-border-subtle rounded-md p-6 transition-colors duration-card-hover ease-card-hover hover:border-primary",
      action:
        "bg-surface-card/90 backdrop-blur-sm border border-border-subtle rounded-md p-7 transition-colors duration-card-hover ease-card-hover hover:border-secondary",
      translucent:
        "bg-surface-card/90 backdrop-blur-sm border border-border-subtle rounded-md p-7",
      solid:
        "bg-surface-card border border-border-subtle rounded-md p-7",
    };

  return (
    <article className={`${variantClasses[variant]} ${className}`.trim()}>
      {children}
    </article>
  );
}

interface InteractiveCardProps {
  href: string;
  title: string;
  description: string;
  className?: string;
}

export function InteractiveCard({
  href,
  title,
  description,
  className = "",
}: InteractiveCardProps) {
  return (
    <Link
      href={href}
      className={`bg-surface-card border border-border-subtle rounded-md p-6 flex flex-col gap-3 transition-colors duration-card-hover ease-card-hover hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`.trim()}
    >
      <header className="flex items-center justify-between gap-3">
        <h3 className="font-title text-title-lg text-on-surface-card">
          {title}
        </h3>
        <AetherIcon name="north_east" className="text-secondary" />
      </header>
      <p className="font-body text-body-md text-on-surface-muted">
        {description}
      </p>
    </Link>
  );
}
