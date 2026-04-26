"use client";

import { CommandTrigger } from "@/components/layout/CommandPalette";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NAV, SITE } from "@/lib/constants";
import { useScroll } from "@/hooks/useScroll";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Navbar() {
  const { y } = useScroll();
  const scrolled = y > 20;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-rule bg-paper/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container>
        <nav
          aria-label="Primary"
          className="flex h-16 items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="group flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:text-accent"
          >
            <span
              className="inline-block h-2 w-2 animate-blink rounded-full bg-accent"
              aria-hidden
            />
            <span>{SITE.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <CommandTrigger />
            <ThemeToggle />
          </div>
        </nav>
      </Container>
    </header>
  );
}
