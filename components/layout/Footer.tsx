import { Container } from "@/components/ui/Container";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { SITE, SOCIALS } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-rule py-16">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
              Built in {SITE.location}
            </p>
            <p className="mt-4 max-w-sm font-display text-2xl leading-tight text-balance">
              Got something interesting to build?{" "}
              <MagneticLink href="/#contact" className="text-accent">
                Let&apos;s talk.
              </MagneticLink>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                Elsewhere
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <MagneticLink href={s.href}>{s.label}</MagneticLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                Navigate
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <MagneticLink href="/">Home</MagneticLink>
                </li>
                <li>
                  <MagneticLink href="/projects">Projects</MagneticLink>
                </li>
                <li>
                  <MagneticLink href="/#contact">Contact</MagneticLink>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                Colophon
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                <li>Next.js · TypeScript</li>
                <li>Tailwind · Framer Motion</li>
                <li>Deployed on Vercel</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-rule pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint sm:flex-row sm:items-center">
          <span>
            © {year} {SITE.name}. All rights reserved.
          </span>
          <span>v3.0 · Last updated {new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
        </div>
      </Container>
    </footer>
  );
}
