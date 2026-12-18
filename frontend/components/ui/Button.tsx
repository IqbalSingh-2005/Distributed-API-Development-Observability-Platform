import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export type ButtonVariant = "default" | "primary" | "accent" | "ghost";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default:
    "border border-border-default bg-surface-1 text-text-primary hover:bg-surface-2 hover:border-border-strong",
  primary:
    "border border-text-primary bg-text-primary text-canvas hover:bg-white hover:border-white",
  accent:
    "border border-accent bg-accent text-white hover:bg-accent-hover hover:border-accent-hover disabled:opacity-70 disabled:cursor-wait",
  ghost:
    "border border-transparent bg-transparent text-text-secondary hover:bg-surface-2 hover:text-text-primary",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "h-8 px-3 text-[0.8rem] rounded-[6px]",
  sm: "h-[34px] px-[13px] text-[0.86rem] rounded-[6px]",
  md: "h-10 px-4 text-[0.9rem] rounded-[6px]",
  lg: "h-11 px-5 text-[0.94rem] rounded-[8px]",
};

const BASE_CLASSES =
  "group inline-flex items-center justify-center gap-2 font-medium whitespace-nowrap cursor-pointer select-none transition-[background-color,border-color,transform,color] duration-150 active:translate-y-px disabled:pointer-events-none";

interface CommonButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ButtonElementProps = CommonButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonButtonProps> & {
    href?: undefined;
  };

type LinkElementProps = CommonButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonButtonProps> & {
    href: string;
  };

export type ButtonProps = ButtonElementProps | LinkElementProps;

export function Button({
  variant = "default",
  size = "md",
  iconLeft,
  iconRight,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);

  const content = (
    <>
      {iconLeft}
      {children}
      {iconRight}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    const isInternal = href.startsWith("/") || href.startsWith("#");

    if (isInternal) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {content}
        </Link>
      );
    }

    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonElementProps, keyof CommonButtonProps>;
  return (
    <button type={buttonProps.type ?? "button"} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
