import { cn } from "@/lib/utils";
import type { ReactNode, ElementType } from "react";

type HeadingProps = {
  children: ReactNode;
  as?: ElementType;
  variant?: "display" | "title" | "subtitle" | "eyebrow";
  className?: string;
  id?: string;
};

const variantClasses = {
  display:
    "font-display text-display-xl font-medium text-balance leading-[0.95]",
  title: "font-display text-display-lg font-medium text-balance",
  subtitle: "font-display text-display-md font-normal text-balance",
  eyebrow:
    "font-mono text-xs uppercase tracking-[0.2em] text-ink-muted",
} as const;

export function Heading({
  children,
  as: Tag = "h2",
  variant = "title",
  className,
  id,
}: HeadingProps) {
  return (
    <Tag id={id} className={cn(variantClasses[variant], className)}>
      {children}
    </Tag>
  );
}
