export function KnowledgeGraphSvg() {
  return (
    <svg
      viewBox="0 0 640 160"
      className="w-full h-36"
      role="img"
      aria-label="AETHER Knowledge Graph Topology Visualization"
    >
      <line x1="80" y1="80" x2="220" y2="40" stroke="#252D3B" strokeWidth="1.5" />
      <line x1="80" y1="80" x2="220" y2="120" stroke="#252D3B" strokeWidth="1.5" />
      <line
        x1="220"
        y1="40"
        x2="390"
        y2="80"
        stroke="#8B9DFF"
        strokeWidth="1.5"
        strokeOpacity="0.7"
      />
      <line
        x1="220"
        y1="120"
        x2="390"
        y2="80"
        stroke="#63E6D2"
        strokeWidth="1.5"
        strokeOpacity="0.7"
      />
      <line
        x1="390"
        y1="80"
        x2="560"
        y2="45"
        stroke="#8B9DFF"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />
      <line
        x1="390"
        y1="80"
        x2="560"
        y2="115"
        stroke="#63E6D2"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />
      <circle
        cx="80"
        cy="80"
        r="10"
        fill="#151B27"
        stroke="#9AA5B5"
        strokeWidth="2"
      />
      <circle
        cx="220"
        cy="40"
        r="12"
        fill="#141A33"
        stroke="#8B9DFF"
        strokeWidth="2"
      />
      <circle
        cx="220"
        cy="120"
        r="12"
        fill="#0B2421"
        stroke="#63E6D2"
        strokeWidth="2"
      />
      <circle
        cx="390"
        cy="80"
        r="16"
        fill="#141A33"
        stroke="#8B9DFF"
        strokeWidth="2.5"
      />
      <circle cx="390" cy="80" r="5" fill="#F5F7FA" />
      <circle
        cx="560"
        cy="45"
        r="11"
        fill="#151B27"
        stroke="#8B9DFF"
        strokeWidth="2"
      />
      <circle
        cx="560"
        cy="115"
        r="11"
        fill="#151B27"
        stroke="#63E6D2"
        strokeWidth="2"
      />
      <text
        x="80"
        y="108"
        textAnchor="middle"
        fill="#9AA5B5"
        fontSize="11"
        fontFamily="var(--font-geist-mono), monospace"
      >
        CORPUS
      </text>
      <text
        x="220"
        y="20"
        textAnchor="middle"
        fill="#F5F7FA"
        fontSize="11"
        fontFamily="var(--font-geist-mono), monospace"
      >
        VECTOR INDEX
      </text>
      <text
        x="220"
        y="148"
        textAnchor="middle"
        fill="#F5F7FA"
        fontSize="11"
        fontFamily="var(--font-geist-mono), monospace"
      >
        POLICY GRAPH
      </text>
      <text
        x="390"
        y="114"
        textAnchor="middle"
        fill="#8B9DFF"
        fontSize="11"
        fontFamily="var(--font-geist-mono), monospace"
      >
        AETHER CORE
      </text>
      <text
        x="560"
        y="25"
        textAnchor="middle"
        fill="#F5F7FA"
        fontSize="11"
        fontFamily="var(--font-geist-mono), monospace"
      >
        INSIGHTS
      </text>
      <text
        x="560"
        y="142"
        textAnchor="middle"
        fill="#63E6D2"
        fontSize="11"
        fontFamily="var(--font-geist-mono), monospace"
      >
        REPORT
      </text>
    </svg>
  );
}
