import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and conditions for using the ${site.name} website and support request form.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalLayout title="Terms and Conditions" updated="December 14, 2026">
      <p>
        By using the {site.name} website, you agree to these terms. If you do not agree, please do not use the
        website.
      </p>

      <h2>About this website</h2>
      <p>
        {site.name} provides general information about common printer setup, connectivity and troubleshooting topics,
        and a form for submitting support requests. {site.name} is an independent platform and is not affiliated
        with, endorsed by or sponsored by any printer manufacturer.
      </p>

      <h2>General guidance only</h2>
      <p>
        Troubleshooting steps and chat assistant answers on this website are general in nature. Printers differ, and
        the guidance may not apply to your specific device. Always follow your printer manufacturer&apos;s
        instructions and safety information. Turn off and unplug a printer before reaching inside it.
      </p>
      <p>
        Not every printer problem can be resolved through guidance or remote assistance. Some issues, such as
        hardware faults, may require repair or replacement.
      </p>

      <h2>Support requests</h2>
      <p>
        Submitting a support request does not create a service contract or guarantee a particular outcome or response
        time. Please provide accurate contact details so your request can be followed up.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Do not submit false, abusive or automated requests.</li>
        <li>Do not attempt to disrupt, overload or gain unauthorised access to the website.</li>
        <li>Do not submit passwords, payment details or other sensitive information.</li>
      </ul>

      <h2>Automated assistant</h2>
      <p>
        The chat assistant provides pre-written, automated answers. It is not a live person and cannot access or
        control your devices.
      </p>

      <h2>Contact details</h2>
      <p>
        Phone numbers or email addresses marked as placeholders on this website are not active contact channels. Please
        use the support request form.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, {site.name} is not liable for any loss or damage arising from the use of
        information on this website. You are responsible for any actions you take on your own equipment.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. Continued use of the website means you accept the updated terms.</p>
    </LegalLayout>
  );
}
