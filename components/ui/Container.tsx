import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  size?: "default" | "narrow" | "wide";
  as?: "div" | "section" | "article" | "main" | "header" | "footer";
};

const sizes = {
  narrow: "max-w-3xl",
  default: "max-w-container",
  wide: "max-w-[1440px]",
} as const;

export function Container({
  children,
  className,
  size = "default",
  as: Tag = "div",
  ...rest
}: ContainerProps) {
  return (
    <Tag
      className={cn("mx-auto w-full px-6 md:px-10 lg:px-16", sizes[size], className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
