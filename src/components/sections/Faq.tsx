"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { Reveal, SupportButton } from "../client-ui";
import { SectionHeading } from "../ui";

export default function Faq({
  limit,
  bg = "bg-white",
}: {
  limit?: number;
  bg?: "bg-white" | "bg-surface";
}) {
  const [open, setOpen] = useState<number | null>(0);
  const items = limit ? faqs.slice(0, limit) : faqs;
  const isPreview = Boolean(limit && limit < faqs.length);

  return (
    <section id="faq" aria-labelledby="faq-title" className={`section-y ${bg}`}>
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Quick answers to the printer questions we see most often. Can't find what you're looking for?"
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <SupportButton className="btn btn-primary">Submit a Support Request</SupportButton>
            {isPreview && (
              <Link href="/faq" className="btn btn-outline">
                View All FAQs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="divide-y divide-line/70 overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-soft)]">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q} className={isOpen ? "bg-brand/[0.025]" : "transition-colors hover:bg-surface/50"}>
                  <h3 className="text-base font-semibold">
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-[0.98rem] font-semibold transition-colors sm:px-6 ${
                        isOpen ? "text-brand" : "text-ink hover:text-brand"
                      }`}
                    >
                      {item.q}
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition duration-300 ${
                          isOpen ? "rotate-45 border-brand bg-brand text-white" : "border-line text-muted"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 pr-14 text-[0.9375rem] leading-relaxed text-muted sm:px-6 sm:pr-16">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
