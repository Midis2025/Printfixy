import Image from "next/image";
import { printerTypes } from "@/lib/content";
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

        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {printerTypes.map((t, i) => (
            <Reveal as="li" key={t.key} delay={(i % 3) * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                <div className="relative aspect-[16/9] overflow-hidden bg-navy">
                  <Image
                    src={t.image}
                    alt={t.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent"
                    aria-hidden="true"
                  />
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
