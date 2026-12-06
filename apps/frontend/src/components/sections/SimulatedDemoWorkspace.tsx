"use client";

import { useEffect, useRef, useState } from "react";
import { AetherIcon } from "@/components/ui/AetherIcon";
import { Button } from "@/components/ui/Button";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  DEMO_EXAMPLE_KEYS,
  DEMO_SAMPLES,
  matchDemoSampleKey,
} from "@/lib/data/demo-samples";
import type { DemoSampleKey } from "@/types";

interface SimulatedDemoWorkspaceProps {
  variant?: "home" | "page";
}

export function SimulatedDemoWorkspace({
  variant = "home",
}: SimulatedDemoWorkspaceProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [promptInput, setPromptInput] = useState(
    DEMO_SAMPLES.retrieval.prompt
  );
  const [activeKey, setActiveKey] = useState<DemoSampleKey>("retrieval");
  const [displayedKey, setDisplayedKey] =
    useState<DemoSampleKey>("retrieval");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressWidth, setProgressWidth] = useState("35%");
  const [processingStep, setProcessingStep] = useState(
    "Indexing research query and mapping relevant source clusters..."
  );
  const [promptError, setPromptError] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);

  function clearTimers() {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }

  useEffect(() => {
    return () => clearTimers();
  }, []);

  function handleSelectExample(key: DemoSampleKey) {
    clearTimers();
    setIsProcessing(false);
    setPromptError(null);
    setActiveKey(key);
    setPromptInput(DEMO_SAMPLES[key].prompt);
  }

  function handleGenerate() {
    const trimmed = promptInput.trim();
    if (!trimmed) {
      setPromptError("Please enter a research prompt or select an example.");
      return;
    }

    setPromptError(null);
    clearTimers();
    const matchedKey = matchDemoSampleKey(trimmed, activeKey);

    if (prefersReduced) {
      setDisplayedKey(matchedKey);
      setIsProcessing(false);
      return;
    }

    setIsProcessing(true);
    setProgressWidth("35%");
    setProcessingStep(
      "Indexing research query and mapping relevant source clusters..."
    );

    const stepTimer = window.setTimeout(() => {
      setProgressWidth("75%");
      setProcessingStep(
        "Cross-referencing evidence and structuring simulated findings..."
      );
    }, 350);

    const completeTimer = window.setTimeout(() => {
      setDisplayedKey(matchedKey);
      setIsProcessing(false);
      setProgressWidth("35%");
    }, 750);

    timersRef.current = [stepTimer, completeTimer];
  }

  function handleReset() {
    clearTimers();
    setPromptError(null);
    setActiveKey("retrieval");
    setDisplayedKey("retrieval");
    setPromptInput(DEMO_SAMPLES.retrieval.prompt);
    setIsProcessing(false);
    setProgressWidth("35%");
  }

  const activeOutput = DEMO_SAMPLES[displayedKey];
  const outerFrameClass =
    variant === "home"
      ? "rounded-lg bg-surface border border-border-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      : "rounded-lg bg-surface-secondary border border-border-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12";
  const textareaSurfaceClass =
    variant === "home" ? "bg-surface-card" : "bg-surface";
  const trackSurfaceClass =
    variant === "home" ? "bg-surface-secondary" : "bg-surface";

  return (
    <div className={outerFrameClass}>
      <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-border-subtle p-6 lg:p-8 flex flex-col gap-6 bg-surface-card/40">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="demo-prompt-input"
            className="font-label text-label-mono uppercase text-primary"
          >
            RESEARCH PROMPT
          </label>
          <textarea
            id="demo-prompt-input"
            rows={4}
            value={promptInput}
            onChange={(e) => {
              setPromptInput(e.target.value);
              if (promptError) setPromptError(null);
            }}
            aria-invalid={promptError ? true : undefined}
            aria-describedby={promptError ? "demo-prompt-error" : undefined}
            placeholder="Enter a research question..."
            className={`w-full rounded ${textareaSurfaceClass} border border-border-subtle text-on-surface font-body text-body-sm p-3.5 outline-none transition-colors duration-state-change ease-state-change focus:border-primary focus:ring-1 focus:ring-primary`}
          />
          {promptError ? (
            <span
              id="demo-prompt-error"
              role="alert"
              className="font-body text-body-sm text-error"
            >
              {promptError}
            </span>
          ) : null}
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="font-label text-label-mono uppercase text-on-surface-muted">
            EXAMPLE PROMPTS
          </span>
          {DEMO_EXAMPLE_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectExample(key)}
              className="text-left p-3 rounded bg-surface-card border border-border-subtle font-body text-body-sm text-on-surface-muted hover:text-on-surface hover:border-primary transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            >
              {DEMO_SAMPLES[key].shortLabel}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            variant="primary"
            onClick={handleGenerate}
            disabled={isProcessing}
          >
            <span>Generate Insights</span>
          </Button>
          <Button variant="secondary" onClick={handleReset}>
            <span>Reset</span>
          </Button>
        </div>
      </div>

      <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col gap-6">
        {isProcessing ? (
          <div
            id="demo-processing"
            className="rounded-md bg-surface-card border border-primary/50 p-6 flex flex-col gap-4"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-label-mono uppercase text-primary">
                SIMULATED PROCESSING // RUNNING
              </span>
              <AetherIcon name="sync" className="text-primary animate-spin" />
            </div>
            <p className="font-body text-body-sm text-on-surface-muted">
              {processingStep}
            </p>
            <div
              className={`w-full h-1.5 rounded-full ${trackSurfaceClass} overflow-hidden`}
            >
              <div
                className="h-full bg-secondary transition-all duration-surface-enter ease-surface-enter"
                style={{ width: progressWidth }}
              />
            </div>
          </div>
        ) : (
          <div id="demo-results" className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
              <div>
                <span className="font-label text-label-mono uppercase text-secondary">
                  STRUCTURED RESEARCH OUTPUT
                </span>
                {variant === "home" ? (
                  <h3 className="font-headline text-headline-sm text-on-surface mt-1">
                    {activeOutput.title}
                  </h3>
                ) : (
                  <h2 className="font-headline text-headline-sm text-on-surface mt-1">
                    {activeOutput.title}
                  </h2>
                )}
              </div>
              <span className="font-label text-label-mono text-on-surface-muted">
                SIMULATED PREVIEW
              </span>
            </div>

            <div className="p-4 rounded bg-surface-card border border-border-subtle flex flex-col gap-2">
              <span className="font-label text-label-mono uppercase text-primary">
                EXECUTIVE SUMMARY
              </span>
              <p className="font-body text-body-sm text-on-surface-muted">
                {activeOutput.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded bg-surface-card border border-border-subtle flex flex-col gap-2">
                <span className="font-label text-label-mono uppercase text-secondary">
                  KEY INSIGHT 01
                </span>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {activeOutput.insight1}
                </p>
              </div>
              <div className="p-4 rounded bg-surface-card border border-border-subtle flex flex-col gap-2">
                <span className="font-label text-label-mono uppercase text-primary">
                  KEY INSIGHT 02
                </span>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {activeOutput.insight2}
                </p>
              </div>
            </div>

            {variant === "home" ? (
              <div className="p-4 rounded bg-surface-secondary border border-border-subtle flex flex-wrap items-center justify-between gap-3">
                <span className="font-body text-body-sm text-on-surface">
                  Report Preview Ready — Structured Brief Format
                </span>
                <span className="font-label text-label-mono text-secondary">
                  3 VERIFIED SECTIONS
                </span>
              </div>
            ) : (
              <div className="p-5 rounded bg-surface border border-border-subtle flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-body text-body-sm text-on-surface">
                    Ready to deploy structured research for your team?
                  </span>
                  <span className="font-label text-label-mono text-secondary">
                    SIMULATED MVP OUTPUT
                  </span>
                </div>
                <Button href="/contact" variant="primary">
                  <span>Get Started</span>
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
