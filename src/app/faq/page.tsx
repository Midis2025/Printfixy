import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import PageHero from "@/components/PageHero";
import Faq from "@/components/sections/Faq";
import { faqs } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Answers to common questions about printer setup, Wi-Fi connectivity, printing errors, scanning and submitting a support request on ${site.name}.`,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]}
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Find quick answers covering printer setup, wireless connectivity, printing errors, scanning issues and how support requests work."
        bgImage="/images/printers/home-printer.jpg"
        bgAlt="Compact unbranded desktop printer on a clean desk with paper loaded"
        primaryCtaLabel="Submit a Support Request"
        secondaryCta={{ label: "Troubleshooting Guides", href: "/troubleshooting" }}
      />
      <Faq bg="bg-surface" />
      <ContactCta
        eyebrow="Still have questions?"
        title="Didn't Find What You Were Looking For?"
        description="Send us the details of your printer issue through our support form or visit the Contact page."
        secondaryHref="/contact"
        secondaryLabel="Contact Us"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
