import type { ReactNode } from "react";
import { cn } from "./cn";

export type BadgeTone = "neutral" | "ok" | "err" | "warn" | "info" | "accent" | "patch";
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-surface-2 border-border-default text-text-secondary",
  ok: "bg-ok/12 border-ok/30 text-ok",
  err: "bg-err/12 border-err/30 text-err",
  warn: "bg-warn/12 border-warn/30 text-warn",
  info: "bg-info/12 border-info/30 text-info",
  accent: "bg-accent/12 border-accent/35 text-accent-bright",
  patch: "bg-patch/12 border-patch/30 text-patch",
};

export const HTTP_METHOD_TEXT: Record<HttpMethod, string> = {
  GET: "text-ok",
  POST: "text-warn",
  PUT: "text-info",
  PATCH: "text-patch",
  DELETE: "text-err",
};

interface BadgeProps {
  tone?: BadgeTone;
  mono?: boolean;
  bordered?: boolean;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

export function Badge({
  tone = "neutral",
  mono = true,
  bordered = false,
  dot = false,
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[0.72rem] font-medium whitespace-nowrap",
        mono && "font-mono tabular-nums",
        bordered ? "border" : "border border-transparent",
        TONE_CLASSES[tone],
        className
      )}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  );
}

interface MethodBadgeProps {
  method: HttpMethod;
  className?: string;
}

export function MethodBadge({ method, className }: MethodBadgeProps) {
  return (
    <span
      className={cn(
        "font-mono text-[0.68rem] font-medium min-w-[42px] tracking-[0.02em] inline-block",
        HTTP_METHOD_TEXT[method],
        className
      )}
    >
      {method}
    </span>
  );
}
