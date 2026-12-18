import { cn } from "./cn";

export type KeyValuePair = readonly [key: string, value: string];

interface KeyValueTableProps {
  rows: ReadonlyArray<KeyValuePair>;
  emptyMessage: string;
  resolveValue?: (value: string) => string;
  keyHeader?: string;
  valueHeader?: string;
  className?: string;
}

export function KeyValueTable({
  rows,
  emptyMessage,
  resolveValue,
  keyHeader = "Key",
  valueHeader = "Value",
  className,
}: KeyValueTableProps) {
  if (!rows.length) {
    return <div className="text-text-muted py-2 px-1">{emptyMessage}</div>;
  }

  return (
    <table className={cn("w-full border-collapse font-mono text-[0.78rem]", className)}>
      <thead>
        <tr>
          <th className="text-left font-medium text-[0.7rem] uppercase tracking-[0.05em] text-text-dim px-2 pt-1 pb-1.5 border-b border-border-subtle">
            {keyHeader}
          </th>
          <th className="text-left font-medium text-[0.7rem] uppercase tracking-[0.05em] text-text-dim px-2 pt-1 pb-1.5 border-b border-border-subtle">
            {valueHeader}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([k, v], idx) => {
          const resolved = resolveValue ? resolveValue(v) : v;
          const isVar = resolved !== v;
          return (
            <tr key={`${k}-${idx}`}>
              <td className="py-1.5 px-2 border-b border-border-subtle text-text-primary w-[34%] align-top">
                {k}
              </td>
              <td className="py-1.5 px-2 border-b border-border-subtle text-text-secondary align-top break-all">
                {isVar ? (
                  <>
                    <span className="text-accent-bright">{resolved}</span>{" "}
                    <span className="text-text-dim">({v})</span>
                  </>
                ) : (
                  v
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
