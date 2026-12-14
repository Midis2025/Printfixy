import { features } from "@/lib/content";
import { Reveal } from "../client-ui";
import { SectionHeading } from "../ui";

export default function WhyChoose() {
  return (
    <section aria-labelledby="why-title" className="section-y bg-surface">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="why-title"
            eyebrow="Why choose us"
            title="Why Choose Our Support Platform"
            description="Built to make printer help clear and approachable, whatever your level of technical experience."
          />
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal as="li" key={f.title} delay={i * 0.06} className="h-full">
                <article className="card relative flex h-full flex-col overflow-hidden p-6">
                  <span
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand to-cyan opacity-80"
                    aria-hidden="true"
                  />
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink">{f.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{f.description}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
