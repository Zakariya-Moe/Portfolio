"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

type MagneticLinkProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
};

export function MagneticLink({
  href,
  children,
  external,
  className,
}: MagneticLinkProps) {
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  const classes = cn(
    "link-underline relative inline-block transition-colors duration-300 hover:text-accent",
    className,
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
