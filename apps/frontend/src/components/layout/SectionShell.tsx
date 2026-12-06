import type { ReactNode } from "react";

interface SectionShellProps {
  id?: string;
  polarity?: "transparent" | "solid-dark";
  border?: "y" | "t" | "b" | "none";
  padding?: "lg" | "md" | "compact" | "none";
  motionTag?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

export function SectionShell({
  id,
  polarity = "transparent",
  border = "none",
  padding = "lg",
  motionTag,
  className = "",
  innerClassName = "",
  children,
}: SectionShellProps) {
  const paddingClasses: Record<NonNullable<SectionShellProps["padding"]>, string> =
    {
      lg: "py-24 lg:py-32",
      md: "py-20 lg:py-28",
      compact: "py-20 lg:py-24",
      none: "",
    };

  if (polarity === "solid-dark") {
    const borderClass =
      border === "y"
        ? "border-y border-border-subtle"
        : border === "t"
          ? "border-t border-border-subtle"
          : border === "b"
            ? "border-b border-border-subtle"
            : "";

    return (
      <section
        id={id}
        data-aether-section="solid-dark"
        data-aether-motion={motionTag}
        className={`bg-surface-secondary ${borderClass} ${paddingClasses[padding]} ${className}`.trim()}
      >
        <div
          className={`max-w-[1280px] mx-auto px-6 lg:px-8 ${innerClassName}`.trim()}
        >
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      data-aether-section="transparent"
      data-aether-motion={motionTag}
      className={`max-w-[1280px] mx-auto px-6 lg:px-8 ${paddingClasses[padding]} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
