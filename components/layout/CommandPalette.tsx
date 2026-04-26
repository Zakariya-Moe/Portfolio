"use client";

import { projects } from "@/data/projects";
import { NAV, SOCIALS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Folder,
  Hash,
  Link as LinkIcon,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "@/hooks/useTheme";

type CommandItem = {
  id: string;
  label: string;
  hint?: string;
  group: "Navigate" | "Projects" | "Social" | "Actions";
  action: () => void;
  icon: React.ElementType;
  external?: boolean;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { toggle: toggleTheme, theme } = useTheme();

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  // Global keybind: ⌘K / Ctrl+K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  // Focus input when opened
  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  // Lock body scroll when open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const items: CommandItem[] = useMemo(() => {
    const nav: CommandItem[] = NAV.map((item) => ({
      id: `nav-${item.href}`,
      label: item.label,
      hint: item.href,
      group: "Navigate",
      action: () => {
        router.push(item.href);
        close();
      },
      icon: Hash,
    }));

    const proj: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      label: p.title,
      hint: p.description,
      group: "Projects",
      action: () => {
        router.push(`/projects/${p.slug}`);
        close();
      },
      icon: Folder,
    }));

    const social: CommandItem[] = SOCIALS.map((s) => ({
      id: `social-${s.label}`,
      label: s.label,
      hint: s.handle,
      group: "Social",
      external: true,
      action: () => {
        window.open(s.href, "_blank", "noopener,noreferrer");
        close();
      },
      icon: LinkIcon,
    }));

    const actions: CommandItem[] = [
      {
        id: "action-theme",
        label: `Switch to ${theme === "dark" ? "light" : "dark"} theme`,
        group: "Actions",
        action: () => {
          toggleTheme();
          close();
        },
        icon: theme === "dark" ? Sun : Moon,
      },
    ];

    return [...nav, ...proj, ...social, ...actions];
  }, [router, close, theme, toggleTheme]);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hint?.toLowerCase().includes(q),
    );
  }, [items, query]);

  // Clamp activeIndex when filtered list changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.action();
    }
  };

  // Group filtered items
  const groups = useMemo(() => {
    const map = new Map<CommandItem["group"], CommandItem[]>();
    for (const item of filtered) {
      const arr = map.get(item.group) ?? [];
      arr.push(item);
      map.set(item.group, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <>
      {/* Trigger affordance (visible in nav) is separate — the keybind works globally */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-ink/30 px-4 pt-[15vh] backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-xl overflow-hidden rounded-xl border border-rule bg-paper-raised shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-rule px-5">
                <Search
                  className="h-4 w-4 text-ink-faint"
                  aria-hidden
                />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Search projects, pages, socials…"
                  className="h-14 flex-1 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
                  aria-label="Search commands"
                />
                <kbd className="hidden rounded border border-rule px-1.5 py-0.5 font-mono text-[10px] text-ink-muted md:block">
                  esc
                </kbd>
              </div>

              <div className="max-h-[50vh] overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <div className="px-5 py-10 text-center font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
                    No results
                  </div>
                ) : (
                  groups.map(([group, entries]) => (
                    <div key={group} className="mb-2">
                      <div className="px-5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                        {group}
                      </div>
                      <ul>
                        {entries.map((item) => {
                          const idx = filtered.indexOf(item);
                          const active = idx === activeIndex;
                          const Icon = item.icon;
                          return (
                            <li key={item.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(idx)}
                                onClick={item.action}
                                className={cn(
                                  "flex w-full items-center gap-3 px-5 py-2.5 text-left transition-colors",
                                  active
                                    ? "bg-paper-sunk text-ink"
                                    : "text-ink-muted hover:bg-paper-sunk hover:text-ink",
                                )}
                              >
                                <Icon
                                  className="h-4 w-4 shrink-0"
                                  aria-hidden
                                />
                                <span className="flex-1 truncate text-sm">
                                  {item.label}
                                </span>
                                {item.hint && (
                                  <span className="hidden truncate text-xs text-ink-faint md:block">
                                    {item.hint}
                                  </span>
                                )}
                                {item.external && (
                                  <ArrowUpRight
                                    className="h-3 w-3 text-ink-faint"
                                    aria-hidden
                                  />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between border-t border-rule px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-rule px-1 py-0.5">
                      ↑
                    </kbd>
                    <kbd className="rounded border border-rule px-1 py-0.5">
                      ↓
                    </kbd>
                    navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-rule px-1 py-0.5">
                      ↵
                    </kbd>
                    select
                  </span>
                </div>
                <span>{filtered.length} results</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Small trigger button (for explicit UI affordance in navbar)
export function CommandTrigger({ className }: { className?: string }) {
  const [isMac, setIsMac] = useState(false);
  useEffect(() => {
    setIsMac(
      typeof navigator !== "undefined" &&
        /mac/i.test(navigator.platform),
    );
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        const event = new KeyboardEvent("keydown", {
          key: "k",
          metaKey: isMac,
          ctrlKey: !isMac,
        });
        window.dispatchEvent(event);
      }}
      aria-label="Open command palette"
      className={cn(
        "group hidden items-center gap-2 rounded-full border border-rule px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted transition-colors hover:border-ink hover:text-ink md:inline-flex",
        className,
      )}
    >
      <Search className="h-3 w-3" aria-hidden />
      <span>Search</span>
      <kbd className="rounded border border-rule px-1 py-0.5 text-[9px] group-hover:border-ink">
        {isMac ? "⌘" : "^"}K
      </kbd>
    </button>
  );
}
