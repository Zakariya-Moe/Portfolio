import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center">
      <Container>
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
            404 / Not Found
          </p>
          <h1 className="mt-6 font-display text-display-lg text-balance">
            This page doesn&apos;t exist yet.
          </h1>
          <p className="mt-6 text-lg text-ink-muted text-pretty">
            Either you typed something odd, or I broke a link. Both are
            possible.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/" variant="primary" withArrow>
              Back home
            </Button>
            <Button href="/projects" variant="secondary">
              See projects
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
