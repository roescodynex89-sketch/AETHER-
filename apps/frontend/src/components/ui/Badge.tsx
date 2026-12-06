import type { ReactNode } from "react";

type BadgeVariant = "status" | "hero-pill" | "numeric" | "dot";

interface BadgeProps {
  variant?: BadgeVariant;
  children?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function Badge({
  variant = "status",
  children,
  className = "",
  ariaLabel,
}: BadgeProps) {
  if (variant === "dot") {
    return (
      <span
        role="status"
        aria-label={ariaLabel ?? "Active status"}
        className={`inline-block w-2 h-2 rounded-full bg-success ${className}`.trim()}
      />
    );
  }

  if (variant === "numeric") {
    return (
      <span
        role="status"
        className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-primary-tint border border-border-subtle text-on-primary-tint font-label text-label-mono tabular-nums ${className}`.trim()}
      >
        {children}
      </span>
    );
  }

  if (variant === "hero-pill") {
    return (
      <div
        className={`inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-surface-card/85 border border-border-subtle backdrop-blur-sm ${className}`.trim()}
      >
        <span
          className="w-1.5 h-1.5 rounded-full bg-secondary"
          aria-hidden="true"
        />
        <span className="font-label text-label-mono uppercase text-secondary">
          {children}
        </span>
      </div>
    );
  }

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-secondary-tint border border-border-subtle text-on-secondary-tint font-label text-label-mono ${className}`.trim()}
    >
      <span
        className="w-1.5 h-1.5 rounded-full bg-secondary"
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}
