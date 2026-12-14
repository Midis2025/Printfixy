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

        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Reveal as="li" key={f.title} delay={i * 0.05} className="h-full">
                <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-cyan">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink">{f.title}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-muted">{f.description}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
