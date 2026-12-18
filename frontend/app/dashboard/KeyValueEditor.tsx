"use client";

import type { KeyValueRow } from "./types";

interface KeyValueEditorProps {
  rows: KeyValueRow[];
  emptyMessage: string;
  resolveValue?: (value: string) => string;
  onChange: (nextRows: KeyValueRow[]) => void;
}

export function KeyValueEditor({
  rows,
  emptyMessage,
  resolveValue,
  onChange,
}: KeyValueEditorProps) {
  const updateRow = (index: number, field: "key" | "value", nextValue: string) => {
    onChange(
      rows.map((row, idx) =>
        idx === index ? { ...row, [field]: nextValue } : row
      )
    );
  };

  const removeRow = (index: number) => {
    onChange(rows.filter((_, idx) => idx !== index));
  };

  const addRow = () => {
    onChange([...rows, { key: "", value: "" }]);
  };

  return (
    <div className="space-y-2">
      {rows.length === 0 ? (
        <div className="text-text-muted py-2 px-1">{emptyMessage}</div>
      ) : (
        <table className="w-full border-collapse font-mono text-[0.78rem]">
          <thead>
            <tr>
              <th className="text-left font-medium text-[0.7rem] uppercase tracking-[0.05em] text-text-dim px-2 pt-1 pb-1.5 border-b border-border-subtle w-[34%]">
                Key
              </th>
              <th className="text-left font-medium text-[0.7rem] uppercase tracking-[0.05em] text-text-dim px-2 pt-1 pb-1.5 border-b border-border-subtle">
                Value
              </th>
              <th className="w-10 border-b border-border-subtle" />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => {
              const resolved = resolveValue ? resolveValue(row.value) : row.value;
              const hasVars = resolved !== row.value;

              return (
                <tr key={idx}>
                  <td className="py-1 px-1.5 border-b border-border-subtle align-top">
                    <input
                      type="text"
                      aria-label={`Key ${idx + 1}`}
                      value={row.key}
                      placeholder="key"
                      onChange={(e) => updateRow(idx, "key", e.target.value)}
                      className="w-full bg-transparent px-1.5 py-1 rounded-[4px] text-text-primary placeholder:text-text-dim focus:bg-canvas focus:outline-none"
                    />
                  </td>
                  <td className="py-1 px-1.5 border-b border-border-subtle align-top">
                    <input
                      type="text"
                      aria-label={`Value ${idx + 1}`}
                      value={row.value}
                      placeholder="value"
                      onChange={(e) => updateRow(idx, "value", e.target.value)}
                      className="w-full bg-transparent px-1.5 py-1 rounded-[4px] text-text-secondary placeholder:text-text-dim focus:bg-canvas focus:outline-none"
                    />
                    {hasVars && (
                      <div className="px-1.5 pt-0.5 text-[0.7rem] text-accent-bright break-all">
                        → {resolved}
                      </div>
                    )}
                  </td>
                  <td className="py-1 px-1 border-b border-border-subtle text-right align-top">
                    <button
                      type="button"
                      aria-label={`Remove row ${idx + 1}`}
                      onClick={() => removeRow(idx)}
                      className="px-1.5 py-1 text-[0.72rem] text-text-dim hover:text-err cursor-pointer rounded-[4px]"
                    >
                      ×
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      <button
        type="button"
        onClick={addRow}
        className="px-2 py-1 text-[0.74rem] font-mono text-text-muted hover:text-text-primary hover:bg-surface-2 rounded-[4px] border border-border-subtle cursor-pointer"
      >
        + Add row
      </button>
    </div>
  );
}
