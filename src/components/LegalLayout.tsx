import PageHero from "./PageHero";

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero
        compact
        breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
        eyebrow="Legal"
        title={title}
        description={`Last updated: ${updated}`}
        bgImage="/images/printers/multifunction-printer.jpg"
        bgAlt="Unbranded modern multifunction printer in a clean studio environment"
      />
      <section className="section-y bg-surface">
        <div className="container-x">
          <article className="mx-auto max-w-4xl rounded-2xl bg-white px-6 py-10 shadow-[var(--shadow-soft)] sm:px-12 sm:py-14">
            <div className="legal space-y-4 text-[0.95rem] leading-relaxed text-muted [&_h2]:mt-10 [&_h2:first-child]:mt-0 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:text-ink [&_ul]:space-y-2">
              {children}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
