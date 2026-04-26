import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MagneticLink } from "@/components/ui/MagneticLink";
import {
  getAllSlugs,
  getProjectImage,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [getProjectImage(project)],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const imageSrc = getProjectImage(project);

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="pb-32 pt-24">
      <Container>
        <Reveal>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-accent"
          >
            <ArrowLeft
              className="h-3 w-3 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden
            />
            All projects
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-12 md:grid-cols-12">
          <header className="md:col-span-8">
            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                <span className="tabular">
                  {String(currentIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
                <span>·</span>
                <span className="tabular">{project.year}</span>
                <span>·</span>
                <span>{project.role}</span>
                <span>·</span>
                <span>{project.timeline}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-6 font-display text-display-lg text-balance">
                {project.title}
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-muted text-pretty">
                {project.description}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.live && (
                  <Button
                    href={project.live}
                    variant="primary"
                    withArrow
                  >
                    Visit Live
                  </Button>
                )}
                {project.github && (
                  <Button href={project.github} variant="secondary">
                    <Github className="h-3.5 w-3.5" aria-hidden />
                    Source
                  </Button>
                )}
              </div>
            </Reveal>
          </header>

          <aside className="md:col-span-4 md:border-l md:border-rule md:pl-8">
            <Reveal delay={0.25}>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                Stack
              </h2>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-muted">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <div className="mt-8 space-y-4 border-t border-rule pt-6 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Role
                  </span>
                  <span className="text-right text-ink">{project.role}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Timeline
                  </span>
                  <span className="text-right text-ink">
                    {project.timeline}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Year
                  </span>
                  <span className="text-right text-ink tabular">
                    {project.year}
                  </span>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>

        <Reveal delay={0.3}>
          <div className="relative mt-20 aspect-[16/10] overflow-hidden rounded-lg bg-paper-sunk md:aspect-[21/9]">
            <Image
              src={imageSrc}
              alt={`${project.title} preview`}
              fill
              priority
              sizes="(min-width: 1024px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <section className="mt-24 grid gap-12 md:grid-cols-12">
          <Reveal>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint md:col-span-3">
              Overview
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="max-w-prose text-lg leading-relaxed text-ink-muted text-pretty md:col-span-9 md:col-start-4">
              <p>{project.longDescription}</p>
            </div>
          </Reveal>
        </section>

        <section className="mt-24 grid gap-12 md:grid-cols-12">
          <Reveal>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint md:col-span-3">
              Highlights
            </h2>
          </Reveal>
          <div className="md:col-span-9 md:col-start-4">
            <ul className="space-y-6">
              {project.highlights.map((h, i) => (
                <Reveal key={h} delay={0.1 + i * 0.08}>
                  <li className="flex gap-6 border-t border-rule pt-6 first:border-t-0 first:pt-0">
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint tabular">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-lg leading-relaxed text-ink text-pretty">
                      {h}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {(project.live || project.github) && (
          <Reveal>
            <section className="mt-24 flex flex-wrap items-center justify-between gap-6 rounded-lg border border-rule bg-paper-raised p-8 md:p-12">
              <div>
                <h3 className="font-display text-2xl">
                  Want to go deeper?
                </h3>
                <p className="mt-2 text-ink-muted">
                  Source and live preview below.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.github && (
                  <Button href={project.github} variant="secondary">
                    <Github className="h-3.5 w-3.5" aria-hidden />
                    View source
                  </Button>
                )}
                {project.live && (
                  <Button href={project.live} variant="primary">
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    Open live site
                  </Button>
                )}
              </div>
            </section>
          </Reveal>
        )}

        <Reveal>
          <nav
            aria-label="Project navigation"
            className="mt-24 flex items-center justify-between border-t border-rule pt-8"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
              Next up
            </span>
            <MagneticLink
              href={`/projects/${next.slug}`}
              className="text-right font-display text-2xl md:text-3xl"
            >
              {next.title} →
            </MagneticLink>
          </nav>
        </Reveal>
      </Container>
    </article>
  );
}
