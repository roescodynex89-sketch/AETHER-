import type { ReactNode } from "react";
import type { AccentColor } from "@/types";

interface SectionHeadingProps {
  eyebrow: string;
  eyebrowAccent?: AccentColor;
  title: string;
  titleToken?: "display-lg" | "headline-lg";
  as?: "h1" | "h2";
  description?: string;
  descriptionToken?: "body-lg" | "body-md";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowAccent = "primary",
  title,
  titleToken = "headline-lg",
  as = "h2",
  description,
  descriptionToken = "body-md",
  className = "",
}: SectionHeadingProps) {
  const HeadingTag = as;
  const accentClass =
    eyebrowAccent === "secondary" ? "text-secondary" : "text-primary";
  const headingClass =
    titleToken === "display-lg"
      ? "font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
      : "font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance";
  const bodyClass =
    descriptionToken === "body-lg"
      ? "font-body text-body-lg text-on-surface-muted text-pretty"
      : "font-body text-body-md text-on-surface-muted text-pretty";

  return (
    <div className={`flex flex-col gap-3 ${className}`.trim()}>
      <span
        className={`font-label text-label-mono uppercase ${accentClass}`.trim()}
      >
        {eyebrow}
      </span>
      <HeadingTag className={headingClass}>{title}</HeadingTag>
      {description ? <p className={bodyClass}>{description}</p> : null}
    </div>
  );
}

interface ActionStripProps {
  children: ReactNode;
  className?: string;
}

export function ActionRow({ children, className = "" }: ActionStripProps) {
  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`.trim()}>
      {children}
    </div>
  );
}
