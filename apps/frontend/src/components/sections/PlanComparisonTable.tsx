import { PRICING_COMPARISON_ROWS } from "@/lib/data/pricing";

export function PlanComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-md border border-border-subtle bg-surface">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-border-subtle bg-surface-card">
            <th className="p-4 font-label text-label-mono uppercase text-on-surface-muted">
              Capability
            </th>
            <th className="p-4 font-label text-label-mono uppercase text-on-surface">
              Starter
            </th>
            <th className="p-4 font-label text-label-mono uppercase text-primary">
              Professional
            </th>
            <th className="p-4 font-label text-label-mono uppercase text-secondary">
              Enterprise
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle font-body text-body-sm">
          {PRICING_COMPARISON_ROWS.map((row) => (
            <tr key={row.capability}>
              <td className="p-4 text-on-surface">{row.capability}</td>
              <td className="p-4 text-on-surface-muted tabular-nums">
                {row.starter}
              </td>
              <td className="p-4 text-on-surface tabular-nums">
                {row.professional}
              </td>
              <td className="p-4 text-on-surface">{row.enterprise}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
