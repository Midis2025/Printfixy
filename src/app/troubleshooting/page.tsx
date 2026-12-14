import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import PageHero from "@/components/PageHero";
import Issues from "@/components/sections/Issues";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Printer Troubleshooting Guides",
  description: `Step-by-step troubleshooting guides from ${site.name} for offline printers, Wi-Fi connectivity, stuck print jobs, paper jams, driver errors, scanner issues and print quality.`,
  alternates: { canonical: "/troubleshooting" },
};

export default function TroubleshootingPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Troubleshooting" }]}
        eyebrow="Troubleshooting guides"
        title="Common Printer Problems & Step-by-Step Solutions"
        description="Select an issue below to read its common causes and practical troubleshooting steps. Need extra help? Submit a support request at any time."
        bgImage="/images/printers/paper-tray-closeup.jpg"
        bgAlt="Close-up of an unbranded printer paper tray, precision feed rollers and alignment guides"
        primaryCtaLabel="Get Technical Support"
        secondaryCta={{ label: "Printer Setup Guide", href: "/printer-setup" }}
      />
      <Issues mode="link" hideHeading bg="bg-surface" />
      <ContactCta
        eyebrow="Still stuck?"
        title="Didn't Find a Fix for Your Issue?"
        description="Tell us what your printer is doing and any steps you've already tried so our support team can review your request."
        secondaryHref="/faq"
        secondaryLabel="Browse FAQs"
      />
    </>
  );
}
