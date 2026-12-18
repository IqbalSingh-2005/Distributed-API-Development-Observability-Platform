import type { ReactNode } from "react";
import { cn } from "./cn";

export function JsonHighlight({ data }: { data: unknown }) {
  const formatted = JSON.stringify(data, null, 2);
  if (!formatted) return null;

  const lines = formatted.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          {renderJsonLine(line)}
          {i < lines.length - 1 ? "\n" : null}
        </span>
      ))}
    </>
  );
}

function renderJsonLine(line: string): ReactNode {
  // Match key-value pairs like `  "customer_id": "cus_9821",`
  const kvMatch = line.match(/^(\s*)"([^"]+)"(: )(.*)$/);
  if (kvMatch) {
    const [, indent, key, colon, rest] = kvMatch;
    return (
      <>
        {indent}
        <span className="text-accent-bright">&quot;{key}&quot;</span>
        {colon}
        {renderJsonValue(rest)}
      </>
    );
  }
  return renderJsonValue(line);
}

function renderJsonValue(segment: string): ReactNode {
  const strMatch = segment.match(/^"([^"]*)"(,?)$/);
  if (strMatch) {
    return (
      <>
        <span className="text-ok">&quot;{strMatch[1]}&quot;</span>
        {strMatch[2]}
      </>
    );
  }
  const numMatch = segment.match(/^(-?\d+(?:\.\d+)?)(,?)$/);
  if (numMatch) {
    return (
      <>
        <span className="text-warn">{numMatch[1]}</span>
        {numMatch[2]}
      </>
    );
  }
  const boolMatch = segment.match(/^(true|false|null)(,?)$/);
  if (boolMatch) {
    return (
      <>
        <span className="text-info">{boolMatch[1]}</span>
        {boolMatch[2]}
      </>
    );
  }
  return segment;
}

interface CodeBlockProps {
  children: ReactNode;
  className?: string;
}

export function CodeBlock({ children, className }: CodeBlockProps) {
  return (
    <pre
      className={cn(
        "m-0 px-4 py-3.5 rounded-[8px] border border-border-subtle bg-surface-1 font-mono tabular-nums text-[0.78rem] leading-[1.7] text-text-secondary overflow-x-auto",
        className
      )}
    >
      {children}
    </pre>
  );
}
