import type { Project } from "@/types";

export const FALLBACK_PROJECT_IMAGE =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=80";

export const projects: Project[] = [
  {
    slug: "breakout-bot",
    title: "Breakout Bot",
    description:
      "Algorithmic trading system with volatility-adjusted entries and automated risk management on Alpaca.",
    longDescription:
      "A production-grade algorithmic trading system built around intraday breakout signals. The engine runs continuous paper-trading cycles against Alpaca's API, auto-sizes positions by ATR-normalized volatility, and enforces hard daily-loss circuit breakers. Full code audit across three iterations hardened the order lifecycle and eliminated race conditions between signal generation and fill confirmation.",
    tech: ["Python", "Alpaca API", "pandas", "NumPy", "pytest", "Docker"],
    image:
      "https://images.unsplash.com/photo-1642790551116-18e150f248e3?w=1600&q=80",
    github: "https://github.com",
    featured: true,
    year: 2025,
    role: "Sole engineer",
    timeline: "4 months",
    highlights: [
      "Zero-revision paper-trading deployment after three-pass code audit",
      "ATR-based position sizing replaced fixed notional logic, cutting drawdown variance by ~38%",
      "Circuit-breaker layer halts trading on daily-loss thresholds without manual intervention",
    ],
  },
  {
    slug: "sdwan-dashboard",
    title: "SD-WAN Activity Dashboard",
    description:
      "Dynamic Excel intelligence layer tracking renewals, change orders, disconnects, and pipeline across a three-person engagement team.",
    longDescription:
      "Built a dynamic reporting dashboard for an SD-WAN engagement under viability review. Automated SUMIF/SUMPRODUCT chains rolled up team activity across renewals, change orders, disconnects, net-new pipeline, and WePro handoffs — replacing a manual weekly compile that burned four hours per cycle. The dashboard became the primary artifact in productivity conversations with product leadership.",
    tech: ["Excel", "SUMPRODUCT", "Power Query", "Pivot Tables"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80",
    featured: true,
    year: 2025,
    role: "Engagement Manager",
    timeline: "45 days",
    highlights: [
      "Cut weekly reporting cycle from 4 hours to 15 minutes",
      "Surfaced pipeline trends across Craig Zinn Automotive, Bank of Hemet, Lucid Health, and others",
      "Central artifact in program viability review with product leadership",
    ],
  },
  {
    slug: "portfolio-site",
    title: "Portfolio v3",
    description:
      "This site. Next.js App Router, strict TypeScript, typed data layer, and a command palette that actually earns its keep.",
    longDescription:
      "A ground-up rebuild of my portfolio using the Next.js App Router. Strict separation between content (TypeScript data modules), presentation (composable Tailwind components), and interaction (Framer Motion + a keyboard-first command palette). Deployed to Vercel with Resend-backed contact form and full dark-mode support.",
    tech: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Resend",
      "Vercel",
    ],
    github: "https://github.com",
    live: "https://ahmed.dev",
    featured: true,
    year: 2026,
    role: "Design + Engineering",
    timeline: "2 weeks",
    highlights: [
      "⌘K command palette for keyboard-first navigation",
      "System-aware dark mode with zero flash on load",
      "Typed data layer keeps content fully decoupled from components",
    ],
  },
  {
    slug: "pc-build-configurator",
    title: "PC Build Configurator",
    description:
      "Compatibility-aware parts picker that validates socket, chipset, wattage, and clearance constraints in real time.",
    longDescription:
      "A browser-based configurator for custom PC builds. Real-time constraint solving catches socket mismatches, wattage overcommits, and physical clearance conflicts before checkout. Built from years of hands-on building — every validation rule comes from a mistake I've personally made.",
    tech: ["TypeScript", "React", "Zustand", "Zod", "Tailwind"],
    github: "https://github.com",
    featured: false,
    year: 2024,
    role: "Sole engineer",
    timeline: "6 weeks",
    highlights: [
      "Real-time compatibility validation across 12 constraint categories",
      "Offline-first with IndexedDB-backed build drafts",
      "Parts catalog sourced from a custom scraper + manual verification",
    ],
  },
  {
    slug: "recipe-ledger",
    title: "Recipe Ledger",
    description:
      "A cooking journal for people who iterate. Version your recipes, track what worked, and actually learn from your kitchen.",
    longDescription:
      "Most recipe apps treat recipes as static documents. Recipe Ledger treats them as source-controlled artifacts — every batch gets a version, a tasting note, and a delta from the previous run. Built for home cooks who are trying to actually get better, not just follow instructions.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    github: "https://github.com",
    featured: false,
    year: 2024,
    role: "Sole engineer",
    timeline: "3 months",
    highlights: [
      "Git-style versioning for recipes with visual diffs",
      "Tasting notes attached to specific batches, not generic recipes",
      "Markdown-first editor with live preview",
    ],
  },
  {
    slug: "home-network-audit",
    title: "Home Network Audit Tool",
    description:
      "CLI for mapping home networks, surfacing open ports, and flagging outdated firmware. Born from a cybersecurity coursework project.",
    longDescription:
      "A command-line tool that performs passive discovery of a home network, surfaces services by port, checks firmware versions against known CVE databases, and produces a plain-English report non-technical family members can actually read. Grew out of coursework and got battle-tested on my own network.",
    tech: ["Python", "nmap", "asyncio", "Rich"],
    github: "https://github.com",
    featured: false,
    year: 2023,
    role: "Sole engineer",
    timeline: "2 months",
    highlights: [
      "Passive discovery avoids triggering consumer IDS false positives",
      "CVE cross-referencing with cached offline database",
      "Plain-English output designed for non-technical household members",
    ],
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getProjectImage(project: Project): string {
  return project.image ?? FALLBACK_PROJECT_IMAGE;
}
