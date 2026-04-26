"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/constants";
import { motion, useReducedMotion } from "framer-motion";

export function Hero() {
  const reduced = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduced ? 0 : 0.08,
        delayChildren: reduced ? 0 : 0.15,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      className="relative flex min-h-[90vh] items-center overflow-hidden pt-24"
      aria-label="Introduction"
    >
      {/* Editorial rule lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
      >
        <div className="absolute left-6 top-0 h-full w-px bg-rule md:left-10 lg:left-16" />
        <div className="absolute right-6 top-0 h-full w-px bg-rule md:right-10 lg:right-16" />
      </div>

      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="relative"
        >
          <motion.div
            variants={item}
            className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted"
          >
            <span className="inline-block h-px w-8 bg-ink-muted" aria-hidden />
            <span>Portfolio / 2026</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-display-xl font-medium leading-[0.92] text-balance"
          >
            <span className="block">Frontend engineer</span>
            <span className="block">building interfaces</span>
            <span className="block text-ink-muted">
              that feel <em className="font-normal italic text-accent">inevitable</em>.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-10 max-w-xl text-lg leading-relaxed text-ink-muted text-pretty"
          >
            I&apos;m {SITE.name.split(" ")[0]}. I build products at the
            intersection of design systems, performance, and taste —
            currently shipping from {SITE.location}.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap items-center gap-3"
          >
            <Button href="/#work" variant="primary" size="lg" withArrow>
              View Work
            </Button>
            <Button href="/#contact" variant="secondary" size="lg">
              Get in Touch
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-24 grid grid-cols-3 gap-8 border-t border-rule pt-8 md:max-w-md"
          >
            {[
              { label: "Years", value: "3+" },
              { label: "Projects", value: "20+" },
              { label: "Region", value: "GA-400" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl tabular text-ink">
                  {stat.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
