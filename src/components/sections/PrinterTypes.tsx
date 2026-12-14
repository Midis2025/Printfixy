import { printerTypes } from "@/lib/content";
import DeviceArt from "../illustrations/DeviceArt";
import { Reveal } from "../client-ui";
import { SectionHeading } from "../ui";

export default function PrinterTypes() {
  return (
    <section aria-labelledby="types-title" className="section-y bg-surface">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            id="types-title"
            eyebrow="Printer types"
            title="Support for Different Types of Printers"
            description="Whether it sits on a home desk or serves a whole office, our guidance covers the everyday printing and scanning equipment people rely on."
          />
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {printerTypes.map((t, i) => (
            <Reveal as="li" key={t.key} delay={(i % 3) * 0.07} className="h-full">
              <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy to-navy-3">
                  <div className="grid-bg absolute inset-0 opacity-70" aria-hidden="true" />
                  <DeviceArt
                    kind={t.key}
                    className="absolute inset-0 h-full w-full p-4 transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="sr-only">{t.alt}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold text-ink">{t.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{t.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
