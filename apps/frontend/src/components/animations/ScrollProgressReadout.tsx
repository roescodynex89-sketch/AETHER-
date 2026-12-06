"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function ScrollProgressReadout() {
  const { scrollYProgress } = useScroll();
  const prefersReduced = usePrefersReducedMotion();
  const [progressText, setProgressText] = useState("0.00");

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReduced) {
      setProgressText("0.00");
      return;
    }
    const clamped = Math.min(1, Math.max(0, latest));
    setProgressText(clamped.toFixed(2));
  });

  return (
    <span className="font-label text-label-mono text-on-surface-muted tabular-nums">
      CAM.SYNC //{" "}
      <span className="text-secondary">
        {prefersReduced ? "0.00" : progressText}
      </span>
    </span>
  );
}
