import Link from "next/link";
import { cn } from "./cn";

interface BrandMarkProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandMark({
  href,
  size = "md",
  className,
}: BrandMarkProps) {
  const iconDim = size === "lg" ? 32 : size === "sm" ? 26 : 28;

  const content = (
    <>
      <span
        className={cn(
          "shrink-0 grid place-items-center",
          size === "lg" ? "w-8 h-8" : size === "sm" ? "w-[26px] h-[26px]" : "w-7 h-7"
        )}
        aria-hidden="true"
      >
        <svg width={iconDim} height={iconDim} viewBox="0 0 26 26" fill="none">
          <rect x="1.5" y="1.5" width="23" height="23" rx="5" stroke="#2a3241" fill="#14181f" />
          <path d="M7.5 8.5H13.5V17.5H7.5" stroke="#f0f3f8" strokeWidth="1.6" strokeLinecap="square" />
          <path d="M13.5 13H19" stroke="#3b82f6" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="19" cy="13" r="1.8" fill="#3b82f6" />
        </svg>
      </span>
      <span>
        DAD<span className="text-accent-bright">op</span>
      </span>
    </>
  );

  const classes = cn(
    "inline-flex items-center gap-2.5 font-semibold tracking-[-0.02em] text-text-primary whitespace-nowrap shrink-0",
    size === "lg" ? "text-[1.15rem]" : size === "sm" ? "text-[0.98rem]" : "text-[1.05rem]",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label="DADop home">
        {content}
      </Link>
    );
  }

  return <div className={classes}>{content}</div>;
}
