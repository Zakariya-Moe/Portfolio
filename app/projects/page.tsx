import { Container } from "@/components/ui/Container";
import { ProjectsGrid } from "@/components/ui/ProjectsGrid";
import { projects } from "@/data/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects — frontend engineering, product design, and the occasional trading bot.",
};

export default function ProjectsPage() {
  return (
    <div className="pb-32 pt-32">
      <Container>
        <header className="mb-20 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            Index · All Projects
          </p>
          <h1 className="mt-6 font-display text-display-lg text-balance">
            Everything I&apos;ve built that&apos;s worth showing.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-muted text-pretty">
            A mix of shipped work, side projects, and experiments. Some
            taught me something. Some just taught me what not to do.
          </p>
        </header>

        <ProjectsGrid projects={projects} />
      </Container>
    </div>
  );
}
