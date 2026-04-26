"use client";

import type { Project } from "@/types";
import { getProjectImage } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const imageSrc = getProjectImage(project);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        duration: 0.7,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
    >
      <Link
        href={`/projects/${project.slug}`}
        className="block focus-visible:outline-none"
        aria-label={`View case study for ${project.title}`}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-paper-sunk">
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
          />
          <div
            className={cn(
              "absolute inset-0 bg-ink/0 transition-colors duration-500",
              "group-hover:bg-ink/10",
            )}
            aria-hidden
          />
          <div className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-paper mix-blend-difference">
            {(index + 1).toString().padStart(2, "0")} · {project.year}
          </div>
        </div>

        <div className="mt-6 flex items-start justify-between gap-6">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-2xl transition-colors duration-300 group-hover:text-accent md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 max-w-md text-ink-muted text-pretty">
              {project.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
              {project.tech.slice(0, 4).map((t) => (
                <li key={t}>{t}</li>
              ))}
              {project.tech.length > 4 && (
                <li>+{project.tech.length - 4}</li>
              )}
            </ul>
          </div>

          <div className="shrink-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-rule transition-all duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-paper">
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
