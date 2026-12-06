import type { DemoSample, DemoSampleKey } from "@/types";

export const DEMO_SAMPLES: Record<DemoSampleKey, DemoSample> = {
  retrieval: {
    key: "retrieval",
    shortLabel:
      "Compare enterprise vector retrieval strategies and governance controls.",
    prompt:
      "Compare enterprise vector retrieval strategies and governance controls for regulated AI research teams.",
    title: "Enterprise Vector Retrieval & Governance",
    summary:
      "Hybrid retrieval combining dense semantic embeddings with lexical filtering provides consistent precision across specialized technical corpora while enforcing document-level access controls prior to synthesis.",
    insight1:
      "Pre-retrieval permission filtering prevents unauthorized context assembly in multi-team workspaces.",
    insight2:
      "Inline citation binding links every synthesized claim to its underlying source passage for auditability.",
  },
  agents: {
    key: "agents",
    shortLabel:
      "Evaluate multi-step AI research workflows for technical due diligence.",
    prompt:
      "Evaluate multi-step AI research workflows for technical due diligence.",
    title: "Multi-Step Due Diligence Workflows",
    summary:
      "Decomposing complex due diligence into discrete discovery, cross-referencing, and verification stages improves traceability and reduces unsupported synthesis across large document rooms.",
    insight1:
      "Structured task graphs isolate source extraction from analytical synthesis for clearer human review.",
    insight2:
      "Repeatable workflow templates allow teams to apply consistent evaluation criteria across engagements.",
  },
  reports: {
    key: "reports",
    shortLabel:
      "Structure executive intelligence briefs from distributed product documentation.",
    prompt:
      "Structure executive intelligence briefs from distributed product documentation.",
    title: "Executive Intelligence Brief Synthesis",
    summary:
      "Transforming scattered architecture notes, specifications, and market findings into standardized brief templates ensures leadership teams review concise, evidence-linked recommendations.",
    insight1:
      "Automated theme clustering surfaces recurring technical constraints and strategic trade-offs.",
    insight2:
      "Deterministic report sections keep executive summaries directly tied to supporting evidence tables.",
  },
};

export const DEMO_EXAMPLE_KEYS: DemoSampleKey[] = [
  "retrieval",
  "agents",
  "reports",
];

export function matchDemoSampleKey(
  promptText: string,
  fallback: DemoSampleKey = "retrieval"
): DemoSampleKey {
  const normalized = promptText.trim().toLowerCase();
  if (
    normalized.includes("due diligence") ||
    normalized.includes("workflow")
  ) {
    return "agents";
  }
  if (
    normalized.includes("brief") ||
    normalized.includes("documentation")
  ) {
    return "reports";
  }
  if (
    normalized.includes("vector") ||
    normalized.includes("retrieval")
  ) {
    return "retrieval";
  }
  return fallback;
}
