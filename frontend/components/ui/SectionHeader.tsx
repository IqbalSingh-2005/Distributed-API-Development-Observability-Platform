import type { ReactNode } from "react";
import { cn } from "./cn";
import { Reveal } from "./Reveal";

interface EyebrowProps {
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

export function Eyebrow({ dot = false, className, children }: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[0.75rem] tracking-[0.06em] uppercase text-accent-bright mb-3.5",
        className
      )}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-ok" aria-hidden="true" />}
      {children}
    </div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  reveal?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  reveal = true,
  className,
}: SectionHeaderProps) {
  const inner = (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-x-12 md:gap-y-6 items-end mb-8 md:mb-11",
        className
      )}
    >
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="m-0 font-medium tracking-[-0.028em] text-text-primary text-[clamp(1.65rem,2.6vw,2.25rem)] leading-[1.15]">
          {title}
        </h2>
      </div>
      <p className="m-0 text-text-secondary max-w-[50ch] text-[0.96rem]">{description}</p>
    </div>
  );

  return reveal ? <Reveal>{inner}</Reveal> : inner;
}
