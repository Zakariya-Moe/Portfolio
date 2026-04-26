import { Reveal } from "@/components/animations/Reveal";
import { ContactForm } from "@/components/ui/ContactForm";
import { Container } from "@/components/ui/Container";
import { MagneticLink } from "@/components/ui/MagneticLink";
import { Section } from "@/components/ui/Section";
import { SITE, SOCIALS } from "@/lib/constants";

export function Contact() {
  return (
    <Section id="contact" index="04" label="Get in Touch">
      <Container>
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <h3 className="font-display text-display-md text-balance">
                Let&apos;s build something worth the bandwidth.
              </h3>
              <p className="mt-6 max-w-md text-ink-muted text-pretty">
                Open to full-time frontend roles, contract engagements,
                and collaborations on ambitious projects. No bots, no
                mass outreach — just a real conversation.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-10 space-y-4 border-t border-rule pt-8">
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Email
                  </dt>
                  <dd>
                    <MagneticLink href={`mailto:${SITE.email}`}>
                      {SITE.email}
                    </MagneticLink>
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Based
                  </dt>
                  <dd className="text-ink-muted">{SITE.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    Status
                  </dt>
                  <dd className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="inline-block h-2 w-2 animate-blink rounded-full bg-accent"
                    />
                    <span className="text-ink">Open to work</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {SOCIALS.filter((s) => s.label !== "Email").map((s) => (
                  <MagneticLink
                    key={s.label}
                    href={s.href}
                    className="font-mono text-xs uppercase tracking-[0.18em]"
                  >
                    {s.label} ↗
                  </MagneticLink>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={0.25}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
