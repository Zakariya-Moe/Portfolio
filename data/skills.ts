import type { SkillCategory } from "@/types";

export const skills: SkillCategory[] = [
  {
    label: "Frontend",
    items: [
      { name: "TypeScript", level: "primary" },
      { name: "React", level: "primary" },
      { name: "Next.js", level: "primary" },
      { name: "Tailwind CSS", level: "primary" },
      { name: "Framer Motion", level: "fluent" },
      { name: "Radix UI", level: "fluent" },
      { name: "Zod", level: "fluent" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", level: "primary" },
      { name: "Python", level: "primary" },
      { name: "PostgreSQL", level: "fluent" },
      { name: "Prisma", level: "fluent" },
      { name: "REST", level: "primary" },
      { name: "tRPC", level: "working" },
    ],
  },
  {
    label: "Infra & Tools",
    items: [
      { name: "AWS", level: "fluent" },
      { name: "Docker", level: "fluent" },
      { name: "Git", level: "primary" },
      { name: "Vercel", level: "primary" },
      { name: "GitHub Actions", level: "fluent" },
      { name: "Linux", level: "fluent" },
    ],
  },
];
