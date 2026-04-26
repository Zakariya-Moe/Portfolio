"use client";

import {
  StaggerChildren,
  staggerItem,
} from "@/components/animations/StaggerChildren";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { skills } from "@/data/skills";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function Skills() {
  return (
    <Section id="skills" index="02" label="Capabilities">
      <Container>
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="font-display text-display-md text-balance">
              Stack &amp; tooling
            </h3>
            <p className="mt-6 max-w-sm text-ink-muted text-pretty">
              A practical snapshot of what I reach for most. Depth over
              breadth — I&apos;d rather know five things cold than
              fifteen superficially.
            </p>
          </div>

          <div className="md:col-span-8">
            <StaggerChildren className="space-y-10" stagger={0.08}>
              {skills.map((category) => (
                <motion.div
                  key={category.label}
                  variants={staggerItem}
                  className="border-t border-rule pt-8"
                >
                  <div className="mb-5 flex items-baseline justify-between">
                    <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-ink">
                      {category.label}
                    </h4>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint tabular">
                      {category.items.length.toString().padStart(2, "0")} items
                    </span>
                  </div>
                  <ul className="flex flex-wrap gap-x-6 gap-y-3">
                    {category.items.map((skill) => (
                      <li
                        key={skill.name}
                        className={cn(
                          "group relative text-lg",
                          skill.level === "primary" && "text-ink",
                          skill.level === "fluent" && "text-ink-muted",
                          skill.level === "working" && "text-ink-faint",
                        )}
                      >
                        {skill.name}
                        {skill.level === "primary" && (
                          <span
                            aria-hidden
                            className="ml-1 inline-block h-1.5 w-1.5 translate-y-[-0.2em] rounded-full bg-accent"
                          />
                        )}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </StaggerChildren>

            <div className="mt-10 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Primary
              </span>
              <span>Fluent</span>
              <span className="text-ink-faint/70">Working</span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
