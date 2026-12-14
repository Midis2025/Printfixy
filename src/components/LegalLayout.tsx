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
      />
      <section className="bg-surface">
        <div className="container-x py-14 lg:py-20">
          <article className="card mx-auto max-w-3xl px-6 py-10 sm:px-10 sm:py-12">
            <div className="legal space-y-4 text-[0.9375rem] leading-relaxed text-muted [&_h2]:mt-10 [&_h2:first-child]:mt-0 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:text-ink [&_ul]:space-y-2">
              {children}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
