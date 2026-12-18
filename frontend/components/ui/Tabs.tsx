"use client";

import type { ReactNode } from "react";
import { cn } from "./cn";

export interface TabItem<T extends string = string> {
  id: T;
  label: ReactNode;
  count?: number | string;
}

export type TabsVariant = "underline" | "subtab" | "segmented" | "sidebar";

interface TabsProps<T extends string = string> {
  items: ReadonlyArray<TabItem<T>>;
  value: T;
  onChange: (id: T) => void;
  variant?: TabsVariant;
  ariaLabel: string;
  className?: string;
}

const CONTAINER_STYLES: Record<TabsVariant, string> = {
  underline: "flex items-center gap-1 border-b border-border-subtle overflow-x-auto",
  subtab: "flex items-center gap-3",
  segmented:
    "inline-flex flex-wrap gap-0.5 p-[3px] rounded-[6px] border border-border-default bg-surface-1",
  sidebar: "grid grid-cols-2 border-b border-border-subtle",
};

export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
  variant = "underline",
  ariaLabel,
  className,
}: TabsProps<T>) {
  return (
    <div
      role={variant === "segmented" ? "group" : "tablist"}
      aria-label={ariaLabel}
      className={cn(CONTAINER_STYLES[variant], className)}
    >
      {items.map((item) => {
        const active = item.id === value;

        let btnStyle = "";
        if (variant === "underline") {
          btnStyle = cn(
            "inline-flex items-center gap-1.5 px-2.5 py-2 border-0 border-b-2 bg-transparent text-[0.82rem] font-medium whitespace-nowrap cursor-pointer transition-colors duration-150",
            active
              ? "text-text-primary border-accent"
              : "text-text-muted border-transparent hover:text-text-primary"
          );
        } else if (variant === "subtab") {
          btnStyle = cn(
            "border-0 bg-transparent py-0.5 text-[0.78rem] font-medium cursor-pointer border-b-[1.5px] transition-colors duration-150",
            active
              ? "text-text-primary border-accent-bright"
              : "text-text-muted border-transparent hover:text-text-primary"
          );
        } else if (variant === "segmented") {
          btnStyle = cn(
            "px-3 py-1.5 border-0 rounded-[4px] text-[0.82rem] font-medium cursor-pointer transition-colors duration-150",
            active
              ? "bg-surface-3 text-text-primary"
              : "bg-transparent text-text-muted hover:text-text-primary"
          );
        } else {
          btnStyle = cn(
            "py-[9px] px-2 border-0 border-b-2 text-[0.78rem] font-medium cursor-pointer transition-colors duration-150",
            active
              ? "text-text-primary border-accent bg-surface-1"
              : "text-text-muted border-transparent bg-transparent hover:text-text-primary hover:bg-surface-1"
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            role={variant === "segmented" ? undefined : "tab"}
            aria-selected={variant === "segmented" ? undefined : active}
            aria-pressed={variant === "segmented" ? active : undefined}
            onClick={() => onChange(item.id)}
            className={btnStyle}
          >
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span className="font-mono tabular-nums text-[0.7rem] px-[5px] py-px rounded-[4px] bg-surface-2 text-text-secondary">
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
