"use client";

import { motion } from "motion/react";
import { type KeyboardEvent, useRef, useState } from "react";
import { AetherIcon } from "@/components/ui/AetherIcon";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { KnowledgeGraphSvg } from "./KnowledgeGraphSvg";

type WorkspaceTab = "workspace" | "insights" | "report";

const TABS: { key: WorkspaceTab; label: string }[] = [
  { key: "workspace", label: "Research Workspace" },
  { key: "insights", label: "Structured Insights" },
  { key: "report", label: "Report Preview" },
];

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("workspace");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTab(TABS[nextIndex].key);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div className="flex flex-col gap-12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <SectionHeading
          eyebrow="02 // PRODUCT SHOWCASE"
          eyebrowAccent="secondary"
          title="Inside the AETHER Intelligence Workspace"
          titleToken="headline-lg"
          description="Explore how AETHER orchestrates research queries, maps connected findings, and compiles structured intelligence reports in a single environment."
          className="max-w-2xl"
        />

        <div
          role="tablist"
          aria-label="Workspace views"
          className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-md bg-surface border border-border-subtle self-start"
        >
          {TABS.map((tab, index) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${tab.key}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${tab.key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`px-4 py-2 rounded font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer ${
                  selected
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-muted hover:text-on-surface"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-lg bg-surface border border-border-subtle overflow-hidden">
        <div className="px-5 py-3.5 bg-surface-card border-b border-border-subtle flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full bg-border-subtle"
              aria-hidden="true"
            />
            <span
              className="w-2.5 h-2.5 rounded-full bg-border-subtle"
              aria-hidden="true"
            />
            <span
              className="w-2.5 h-2.5 rounded-full bg-border-subtle"
              aria-hidden="true"
            />
            <span className="ml-2 font-label text-label-mono text-on-surface-muted">
              AETHER_INTELLIGENCE // WORKSPACE_V2
            </span>
          </div>
          <Badge variant="status">SYNTHESIS ACTIVE</Badge>
        </div>

        {activeTab === "workspace" ? (
          <motion.div
            id="panel-workspace"
            role="tabpanel"
            aria-labelledby="tab-workspace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border-subtle p-6 flex flex-col gap-6 bg-surface-secondary/50">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-mono uppercase text-primary">
                  RESEARCH QUERY
                </span>
                <div className="p-4 rounded bg-surface-card border border-border-subtle">
                  <p className="font-body text-body-sm text-on-surface">
                    Analyze emerging enterprise retrieval-augmented
                    architectures, latency trade-offs, and governance patterns
                    across regulated industries.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-label text-label-mono uppercase text-on-surface-muted">
                  PROCESSING PIPELINE
                </span>
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between p-3 rounded bg-surface-card border border-border-subtle">
                    <div className="flex items-center gap-2.5">
                      <AetherIcon
                        name="check_circle"
                        className="text-success"
                      />
                      <span className="font-body text-body-sm text-on-surface">
                        Source Discovery
                      </span>
                    </div>
                    <span className="font-label text-label-mono text-on-surface-muted tabular-nums">
                      18 DOCS
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded bg-surface-card border border-border-subtle">
                    <div className="flex items-center gap-2.5">
                      <AetherIcon
                        name="check_circle"
                        className="text-success"
                      />
                      <span className="font-body text-body-sm text-on-surface">
                        Cross-Reference Graph
                      </span>
                    </div>
                    <span className="font-label text-label-mono text-on-surface-muted tabular-nums">
                      42 NODES
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded bg-primary-tint border border-primary/50">
                    <div className="flex items-center gap-2.5">
                      <AetherIcon name="sync" className="text-primary" />
                      <span className="font-body text-body-sm text-on-surface">
                        Insight Synthesis
                      </span>
                    </div>
                    <span className="font-label text-label-mono text-primary">
                      STRUCTURING
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 p-6 lg:p-8 flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-mono uppercase text-secondary">
                    SYNTHESIZED FINDINGS
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    Hybrid Retrieval &amp; Verification Architecture
                  </h3>
                </div>
                <span className="font-label text-label-mono px-2.5 py-1 rounded bg-surface-card border border-border-subtle text-on-surface-muted">
                  VERIFIED CITATIONS
                </span>
              </div>

              <div className="p-5 rounded-md bg-surface-card border border-border-subtle flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-label text-label-mono uppercase text-on-surface-muted">
                    KNOWLEDGE GRAPH TOPOLOGY
                  </span>
                  <span className="font-label text-label-mono text-secondary">
                    CLUSTER COHERENCE
                  </span>
                </div>
                <KnowledgeGraphSvg />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded bg-surface-card border border-border-subtle flex flex-col gap-2">
                  <span className="font-label text-label-mono text-primary">
                    KEY FINDING 01
                  </span>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Combining lexical indexing with dense semantic embeddings
                    reduces retrieval drift on domain-specific terminology.
                  </p>
                </div>
                <div className="p-4 rounded bg-surface-card border border-border-subtle flex flex-col gap-2">
                  <span className="font-label text-label-mono text-secondary">
                    KEY FINDING 02
                  </span>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Deterministic citation binding ensures every synthesized
                    claim maps directly to an auditable source passage.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}

        {activeTab === "insights" ? (
          <motion.div
            id="panel-insights"
            role="tabpanel"
            aria-labelledby="tab-insights"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 lg:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-md bg-surface-card border border-border-subtle flex flex-col gap-3">
                <span className="font-label text-label-mono text-primary">
                  THEME // ARCHITECTURE
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Decoupled Indexing
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Separating ingestion pipelines from query-time reranking
                  allows teams to update corpora without re-embedding historical
                  archives.
                </p>
              </div>
              <div className="p-5 rounded-md bg-surface-card border border-border-subtle flex flex-col gap-3">
                <span className="font-label text-label-mono text-secondary">
                  THEME // GOVERNANCE
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Access-Aware Retrieval
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Document-level permissions enforced prior to context assembly
                  prevent unauthorized synthesis across internal teams.
                </p>
              </div>
              <div className="p-5 rounded-md bg-surface-card border border-border-subtle flex flex-col gap-3">
                <span className="font-label text-label-mono text-primary">
                  THEME // EVALUATION
                </span>
                <h3 className="font-title text-title-lg text-on-surface">
                  Groundedness Scoring
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Automated claim-to-source verification flags unsupported
                  assertions before reports reach executive stakeholders.
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}

        {activeTab === "report" ? (
          <motion.div
            id="panel-report"
            role="tabpanel"
            aria-labelledby="tab-report"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 lg:p-8"
          >
            <div className="max-w-3xl mx-auto p-6 rounded-md bg-surface-card border border-border-subtle flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
                <div>
                  <span className="font-label text-label-mono text-secondary">
                    EXECUTIVE BRIEF // DRAFT
                  </span>
                  <h3 className="font-headline text-headline-sm text-on-surface mt-1">
                    Enterprise Retrieval Architecture Assessment
                  </h3>
                </div>
                <span className="font-label text-label-mono text-on-surface-muted">
                  6 SECTIONS
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface-muted">
                This brief synthesizes architectural patterns across 18
                technical specifications, highlighting how hybrid retrieval
                pipelines balance precision, auditability, and operational
                simplicity for research-intensive organizations.
              </p>
              <div className="flex flex-col gap-2 pt-2 border-t border-border-subtle">
                <div className="flex items-center justify-between py-1.5">
                  <span className="font-body text-body-sm text-on-surface">
                    1. Retrieval Pipeline Topology
                  </span>
                  <span className="font-label text-label-mono text-primary">
                    INCLUDED
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="font-body text-body-sm text-on-surface">
                    2. Governance &amp; Citation Traceability
                  </span>
                  <span className="font-label text-label-mono text-primary">
                    INCLUDED
                  </span>
                </div>
                <div className="flex items-center justify-between py-1.5">
                  <span className="font-body text-body-sm text-on-surface">
                    3. Recommended Implementation Sequence
                  </span>
                  <span className="font-label text-label-mono text-secondary">
                    READY
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
