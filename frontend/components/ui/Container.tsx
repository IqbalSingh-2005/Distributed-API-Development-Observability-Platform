import type { ReactNode } from "react";
import { cn } from "./cn";

interface ContainerProps {
  className?: string;
  children: ReactNode;
}

export function Container({ className, children }: ContainerProps) {
  return (
    <div className={cn("w-full mx-auto px-[clamp(20px,3.5vw,56px)]", className)}>
      {children}
    </div>
  );
}

interface SectionProps {
  id?: string;
  alt?: boolean;
  border?: boolean;
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  alt = false,
  border = true,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-[clamp(64px,8vw,108px)]",
        border && "border-b border-border-subtle",
        alt && "bg-subtle",
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
