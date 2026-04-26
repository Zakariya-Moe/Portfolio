import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  id?: string;
  label?: string;
  index?: string;
};

export function Section({
  children,
  className,
  id,
  label,
  index,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative py-24 md:py-32 lg:py-40", className)}
      {...rest}
    >
      {(label || index) && (
        <div className="mb-12 flex items-baseline gap-4 md:mb-20">
          {index && (
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint tabular">
              {index}
            </span>
          )}
          {label && (
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              {label}
            </h2>
          )}
          <span
            className="mt-[0.6em] flex-1 border-t border-rule"
            aria-hidden
          />
        </div>
      )}
      {children}
    </section>
  );
}
