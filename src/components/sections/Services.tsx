import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/content";
import { Reveal, SupportButton } from "../client-ui";
import { SectionHeading } from "../ui";

export default function Services({
  hideHeading = false,
  bg = "bg-surface",
}: {
  hideHeading?: boolean;
  bg?: "bg-surface" | "bg-white";
}) {
  return (
    <section id="services" aria-labelledby={hideHeading ? undefined : "services-title"} className={`section-y ${bg}`}>
      <div className="container-x">
        {!hideHeading && (
          <Reveal>
            <SectionHeading
              id="services-title"
              eyebrow="Our services"
              title="Complete Printer Support for Everyday Needs"
              description="Explore guidance for common printer setup, installation, connectivity and troubleshooting requirements."
            />
          </Reveal>
        )}

        <ul className={`${hideHeading ? "" : "mt-14 "}grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4`}>
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal as="li" key={s.title} delay={(i % 4) * 0.06} className="h-full">
                <article className="card group relative flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[var(--shadow-lift)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/10 to-cyan/10 text-brand ring-1 ring-brand/10 transition-colors duration-300 group-hover:from-brand group-hover:to-cyan group-hover:text-white">
                    <Icon className="h-[1.35rem] w-[1.35rem]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold leading-snug text-ink">{s.title}</h3>
                  <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{s.description}</p>
                  <div className="mt-5 flex items-center gap-4 border-t border-line pt-4 text-sm font-semibold">
                    {s.href ? (
                      <Link href={s.href} className="inline-flex items-center gap-1.5 text-brand hover:text-brand-dark">
                        Learn More
                        <span className="sr-only"> about {s.title}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </Link>
                    ) : null}
                    <SupportButton
                      issue={s.issue}
                      className={`inline-flex items-center gap-1.5 ${
                        s.href ? "text-muted hover:text-ink" : "text-brand hover:text-brand-dark"
                      }`}
                      ariaLabel={`Get support for ${s.title}`}
                    >
                      Get Support
                      {!s.href && (
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      )}
                    </SupportButton>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
