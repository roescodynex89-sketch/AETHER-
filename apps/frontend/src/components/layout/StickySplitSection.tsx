import type { ReactNode } from "react";

interface StickySplitSectionProps {
  left: ReactNode;
  right: ReactNode;
  className?: string;
}

export function StickySplitSection({
  left,
  right,
  className = "",
}: StickySplitSectionProps) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-start ${className}`.trim()}
    >
      <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-4">
        {left}
      </div>
      <div className="lg:col-span-7 flex flex-col gap-6">{right}</div>
    </div>
  );
}
