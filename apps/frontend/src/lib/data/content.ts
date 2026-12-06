import type {
  BenefitItem,
  CapabilityItem,
  PrincipleItem,
  ProductEngineItem,
  SolutionItem,
  WorkflowStep,
} from "@/types";

export const VISION_PILLARS = [
  {
    label: "INTELLIGENCE",
    description:
      "Multi-source synthesis and contextual reasoning across research corpora.",
  },
  {
    label: "CLARITY",
    description:
      "Complex technical and market signals distilled into structured outputs.",
  },
  {
    label: "TRUST",
    description:
      "Source-linked evidence trails with transparent reasoning steps.",
  },
] as const;

export const CORE_CAPABILITIES: CapabilityItem[] = [
  {
    title: "AI Research",
    description:
      "Analyze complex information across technical and market domains to generate verifiable research insights.",
    icon: "neurology",
    accent: "primary",
  },
  {
    title: "Intelligent Search",
    description:
      "Surface relevant evidence from distributed research sources with semantic precision and citation context.",
    icon: "manage_search",
    accent: "secondary",
  },
  {
    title: "Data Analysis",
    description:
      "Organize unstructured datasets and qualitative findings into clear, comparable analytical structures.",
    icon: "analytics",
    accent: "primary",
  },
  {
    title: "Report Generation",
    description:
      "Compile structured research reports with executive summaries, evidence tables, and source references.",
    icon: "description",
    accent: "secondary",
  },
  {
    title: "AI Insights",
    description:
      "Highlight critical patterns, contradictions, and strategic recommendations surfaced during analysis.",
    icon: "lightbulb",
    accent: "primary",
  },
  {
    title: "Workflow Intelligence",
    description:
      "Organize recurring research tasks into repeatable, auditable intelligence workflows for your team.",
    icon: "account_tree",
    accent: "secondary",
  },
];

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    eyebrow: "01 // AI STARTUPS",
    title: "AI Startups",
    description:
      "Accelerate technical due diligence, benchmark emerging model capabilities, and synthesize domain knowledge while shipping fast.",
    challenge:
      "Challenge: Technical teams spend days manually synthesizing model papers, competitor architectures, and customer requirements.",
    solution:
      "AETHER Solution: Rapidly compile technical due diligence briefs and architecture comparisons with source-linked citations.",
  },
  {
    eyebrow: "02 // RESEARCH TEAMS",
    title: "Research Teams",
    description:
      "Maintain source-linked literature reviews, map cross-paper findings, and collaborate on structured synthesis without losing provenance.",
    challenge:
      "Challenge: Literature reviews and cross-study synthesis break down when findings are scattered across PDFs and notes.",
    solution:
      "AETHER Solution: Map relationships across primary sources and maintain auditable evidence trails for every conclusion.",
  },
  {
    eyebrow: "03 // BUSINESSES",
    title: "Businesses",
    description:
      "Equip leadership and strategy groups with clear, repeatable briefings built from internal documentation and market research.",
    challenge:
      "Challenge: Leadership teams need clear answers from internal reports and market research without sifting through raw documents.",
    solution:
      "AETHER Solution: Deliver structured executive briefings and repeatable intelligence reports ready for strategic decisions.",
  },
  {
    eyebrow: "04 // AUTOMATION AGENCIES",
    title: "Automation Agencies",
    description:
      "Standardize client discovery, audit technical requirements, and deliver structured intelligence reports at the start of every engagement.",
    challenge:
      "Challenge: Client discovery and technical scoping vary wildly across engagements and eat into delivery time.",
    solution:
      "AETHER Solution: Standardize discovery workflows and generate structured client intelligence reports from day one.",
  },
  {
    eyebrow: "05 // TECHNOLOGY ORGANIZATIONS",
    title: "Technology Organizations",
    description:
      "Unify engineering, product, and compliance research in one governed intelligence layer built for institutional trust.",
    challenge:
      "Challenge: Engineering, product, and compliance groups operate in separate silos with inconsistent knowledge tooling.",
    solution:
      "AETHER Solution: Unify cross-functional research under access-aware retrieval and deterministic reporting standards.",
  },
];

export const BENEFITS_LIST: BenefitItem[] = [
  {
    title: "Faster Research",
    description:
      "Move from open-ended questions to verified source collections and structured synthesis without manual copy-paste cycles.",
    icon: "bolt",
    accent: "primary",
  },
  {
    title: "Structured Insights",
    description:
      "Organize findings into consistent themes, comparisons, and evidence-backed takeaways ready for technical or executive review.",
    icon: "hub",
    accent: "secondary",
  },
  {
    title: "Clearer Decisions",
    description:
      "Inspect the reasoning path and underlying citations behind every conclusion so teams can act with confidence.",
    icon: "verified",
    accent: "primary",
  },
  {
    title: "Organized Workflows",
    description:
      "Keep queries, source sets, analytical notes, and final reports unified in a repeatable workspace structure.",
    icon: "layers",
    accent: "secondary",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "STEP 01",
    title: "Discover Information",
    description:
      "Define your research objective and connect relevant documents, technical papers, and internal knowledge sources.",
    accent: "primary",
  },
  {
    step: "STEP 02",
    title: "Generate Intelligence",
    description:
      "AETHER Intelligence cross-references evidence, maps relationships, and surfaces key patterns across your corpus.",
    accent: "secondary",
  },
  {
    step: "STEP 03",
    title: "Deliver Insights",
    description:
      "Review verified findings and publish structured, decision-ready intelligence reports for your organization.",
    accent: "primary",
  },
];

export const PRODUCT_ENGINES: ProductEngineItem[] = [
  {
    eyebrow: "01 // AI RESEARCH",
    title: "AI Research",
    description:
      "Analyze technical papers, market documentation, and internal knowledge bases to generate structured research insights without manual synthesis bottlenecks.",
    statusLabel: "SYNTHESIS PIPELINE",
    statusTag: "ACTIVE",
    statusSummary: "Multi-document cross-referencing & claim verification.",
    accent: "primary",
  },
  {
    eyebrow: "02 // INTELLIGENT SEARCH",
    title: "Intelligent Search",
    description:
      "Locate relevant evidence across distributed research repositories using semantic intent paired with exact lexical precision.",
    statusLabel: "HYBRID RETRIEVAL",
    statusTag: "INDEXED",
    statusSummary: "Semantic vector matching + domain-aware metadata filtering.",
    accent: "secondary",
  },
  {
    eyebrow: "03 // DATA ANALYSIS",
    title: "Data Analysis",
    description:
      "Organize complex qualitative and quantitative findings into clear, comparable tables, theme clusters, and structured takeaways.",
    statusLabel: "PATTERN CLUSTERING",
    statusTag: "STRUCTURED",
    statusSummary: "Automated comparison matrices & contradiction detection.",
    accent: "primary",
  },
  {
    eyebrow: "04 // REPORT GENERATION",
    title: "Report Generation",
    description:
      "Compile decision-ready research reports complete with executive summaries, structured sections, and verifiable source citations.",
    statusLabel: "BRIEF COMPILER",
    statusTag: "EXPORT READY",
    statusSummary:
      "Consistent report templates for leadership and engineering review.",
    accent: "secondary",
  },
  {
    eyebrow: "05 // WORKFLOW INTELLIGENCE",
    title: "Workflow Intelligence",
    description:
      "Standardize recurring research tasks into repeatable, auditable workflows shared across your product, strategy, and research teams.",
    statusLabel: "ORCHESTRATION",
    statusTag: "REPEATABLE",
    statusSummary: "Versioned research pipelines with clear human checkpoints.",
    accent: "primary",
  },
];

export const ABOUT_PRINCIPLES: PrincipleItem[] = [
  {
    eyebrow: "PRINCIPLE 01",
    title: "Traceability by Default",
    description:
      "Every synthesized claim should remain auditable against its originating source material.",
    accent: "secondary",
  },
  {
    eyebrow: "PRINCIPLE 02",
    title: "Structured Rigor",
    description:
      "Outputs follow consistent analytical schemas so teams can compare findings across projects.",
    accent: "primary",
  },
  {
    eyebrow: "PRINCIPLE 03",
    title: "Restrained Design",
    description:
      "Interfaces should reduce cognitive noise and keep focus on the inquiry at hand.",
    accent: "secondary",
  },
];
