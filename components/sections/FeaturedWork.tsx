import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Section } from "@/components/ui/Section";
import { getFeaturedProjects } from "@/data/projects";
import { MagneticLink } from "@/components/ui/MagneticLink";

export function FeaturedWork() {
  const featured = getFeaturedProjects();

  return (
    <Section id="work" index="03" label="Selected Work">
      <Container>
        <Reveal>
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <h3 className="max-w-2xl font-display text-display-md text-balance">
              A few projects I&apos;m proud of.
            </h3>
            <MagneticLink
              href="/projects"
              className="font-mono text-xs uppercase tracking-[0.18em]"
            >
              View all projects →
            </MagneticLink>
          </div>
        </Reveal>

        <div className="grid gap-16 md:grid-cols-2 md:gap-x-8 md:gap-y-24">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
