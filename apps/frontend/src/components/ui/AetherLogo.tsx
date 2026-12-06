interface AetherLogoProps {
  size?: "header" | "footer";
}

export function AetherLogo({ size = "header" }: AetherLogoProps) {
  const dimension = size === "header" ? 24 : 22;
  const textClass =
    size === "header"
      ? "font-title text-title-lg tracking-tight text-on-surface"
      : "font-title text-title-lg text-on-surface";

  return (
    <span className="inline-flex items-center gap-3">
      <svg
        width={dimension}
        height={dimension}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="text-primary shrink-0"
      >
        <circle
          cx="12"
          cy="12"
          r="9.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.45"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="4"
          transform="rotate(-28 12 12)"
          stroke="#63E6D2"
          strokeWidth="1.25"
        />
        <circle cx="12" cy="12" r="2.25" fill="#F5F7FA" />
      </svg>
      <span className={textClass}>AETHER</span>
    </span>
  );
}
