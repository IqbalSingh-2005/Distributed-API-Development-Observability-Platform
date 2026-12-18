import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/components/ui/cn";

type TextProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  labelRight?: ReactNode;
  rightElement?: ReactNode;
};

/** Reusable labeled text input with optional label action and trailing element. */
export function Text({
  label,
  labelRight,
  rightElement,
  id,
  className,
  type = "text",
  ...props
}: TextProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  const input = (
    <input
      id={inputId}
      type={type}
      className={cn(
        "w-full bg-canvas border border-border-default rounded-[8px] px-3.5 py-2.5 text-[0.94rem] text-text-primary placeholder:text-text-dim outline-none focus:border-accent transition-colors duration-150",
        rightElement ? "pr-11" : undefined,
        className
      )}
      {...props}
    />
  );

  return (
    <div>
      {labelRight ? (
        <div className="flex items-center justify-between mb-2">
          <label htmlFor={inputId} className="text-[0.86rem] font-medium text-text-secondary">
            {label}
          </label>
          {labelRight}
        </div>
      ) : (
        <label htmlFor={inputId} className="block text-[0.86rem] font-medium text-text-secondary mb-2">
          {label}
        </label>
      )}

      {rightElement ? (
        <div className="relative">
          {input}
          {rightElement}
        </div>
      ) : (
        input
      )}
    </div>
  );
}
