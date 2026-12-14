import type { Metadata } from "next";
import ContactCta from "@/components/ContactCta";
import PageHero from "@/components/PageHero";
import HowItWorks from "@/components/sections/HowItWorks";
import PrinterTypes from "@/components/sections/PrinterTypes";
import Services from "@/components/sections/Services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Printer Support Services",
  description: `Explore ${site.name} services including printer installation, wireless setup, offline troubleshooting, driver guidance, scanning configuration and print quality support.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Our services"
        title="Complete Printer Support for Everyday Needs"
        description="Practical guidance for printer installation, wireless connectivity, driver setup, scanning configuration and everyday troubleshooting across home and office devices."
        bgImage="/images/printers/office-printer.jpg"
        bgAlt="Unbranded multi-tray office printer in a clean modern office corridor"
        primaryCtaLabel="Get Technical Support"
        secondaryCta={{ label: "Printer Setup Guide", href: "/printer-setup" }}
      />
      <Services hideHeading bg="bg-surface" />
      <PrinterTypes />
      <HowItWorks />
      <ContactCta
        eyebrow="Submit a request"
        title="Need Help With a Specific Service?"
        description="Choose your printer type and issue in our support request form, or browse our step-by-step troubleshooting guides."
        secondaryHref="/troubleshooting"
        secondaryLabel="View Troubleshooting Guides"
      />
    </>
  );
}
