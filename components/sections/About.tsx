import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" index="01" label="About">
      <Container>
        <div className="grid gap-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">
                Approach
              </p>
              <p className="mt-6 font-display text-3xl leading-tight text-balance">
                I care about the hundred invisible decisions that make
                software feel considered.
              </p>
            </Reveal>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-ink-muted text-pretty md:col-span-7 md:col-start-6">
            <Reveal delay={0.1}>
              <p>
                Three years in technical account coordination at AT&amp;T
                taught me that engineering excellence and business impact
                aren&apos;t separate concerns — they&apos;re the same problem
                viewed from different angles. Every ticket, every
                pipeline report, every product conversation was training
                in translation.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                Now I build frontends the same way. Tight type systems,
                honest components, accessible by default. No magic, no
                abstraction for abstraction&apos;s sake. I&apos;d rather
                ship something small that works than something clever
                that doesn&apos;t.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p>
                Off-hours I build PCs, cook through failure, and tune
                algorithmic trading systems that probably shouldn&apos;t
                be trusted with real money yet. I&apos;m AWS Cloud
                Practitioner certified and keep my cybersecurity chops
                sharp on the side.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
