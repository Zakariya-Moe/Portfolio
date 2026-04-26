"use client";

import { ProjectCard } from "@/components/ui/ProjectCard";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

type ProjectsGridProps = {
  projects: Project[];
};

type Filter = "all" | "featured" | string;

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const techTags = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) p.tech.forEach((t) => set.add(t));
    return Array.from(set).sort();
  }, [projects]);

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    if (filter === "featured") return projects.filter((p) => p.featured);
    return projects.filter((p) => p.tech.includes(filter));
  }, [projects, filter]);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "featured", label: "Featured" },
    ...techTags.slice(0, 6).map((t) => ({ id: t as Filter, label: t })),
  ];

  return (
    <div>
      <div className="mb-12 flex flex-wrap gap-2 border-b border-rule pb-6">
        {filters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300",
                active
                  ? "border-ink bg-ink text-paper"
                  : "border-rule text-ink-muted hover:border-ink hover:text-ink",
              )}
              aria-pressed={active}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between pb-8 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
        <span>
          Showing {filtered.length.toString().padStart(2, "0")} of{" "}
          {projects.length.toString().padStart(2, "0")}
        </span>
        <span>Sorted by year, newest first</span>
      </div>

      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-24 text-center font-mono text-xs uppercase tracking-[0.2em] text-ink-faint"
          >
            No projects match that filter.
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            layout
            className="grid gap-16 md:grid-cols-2 md:gap-x-8 md:gap-y-24"
          >
            {filtered
              .slice()
              .sort((a, b) => b.year - a.year)
              .map((project, i) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.5,
                    delay: (i % 2) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <ProjectCard project={project} index={i} />
                </motion.div>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
