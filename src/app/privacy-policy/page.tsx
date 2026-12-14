import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects information submitted through its support request form.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="December 14, 2026">
      <p>
        This Privacy Policy explains what information {site.name} collects when you use this website, how it is used
        and the choices you have. We aim to collect only what is needed to respond to your support request.
      </p>

      <h2>Information we collect</h2>
      <p>When you submit a support request, we collect the details you enter in the form:</p>
      <ul>
        <li>Full name, email address and phone number</li>
        <li>Printer type and, if you choose to provide it, printer model</li>
        <li>The issue category you select and your description of the problem</li>
        <li>The date and time the request was submitted</li>
      </ul>
      <p>
        Our hosting provider may also process standard technical information such as IP addresses, which we use
        temporarily to limit automated or abusive submissions. We do not store your IP address with your request.
      </p>
      <p>
        The automated chat assistant runs entirely in your browser. Messages you type into it are not sent to or
        stored on our servers.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To review your support request and follow up with you about it</li>
        <li>To keep the support request form working and protect it from spam and misuse</li>
      </ul>
      <p>
        We do not sell your personal information and we do not use your support request details for advertising.
      </p>

      <h2>What not to include</h2>
      <p>
        Please do not include passwords, payment card numbers, government identification numbers or other sensitive
        information in the form or in the chat assistant. They are not needed to review a printer issue.
      </p>

      <h2>Storage and security</h2>
      <p>
        Support requests are stored in a secured database. Access to stored requests is limited to people who need it
        to review and respond to support requests. Data is transmitted over encrypted connections where supported by
        your browser and our hosting environment. No method of storage or transmission is completely secure, but we
        take reasonable measures to protect your information.
      </p>

      <h2>Retention</h2>
      <p>
        We keep support request details only for as long as needed to handle your request and for reasonable
        record-keeping, after which they are deleted.
      </p>

      <h2>Your choices</h2>
      <p>
        You may ask us to access, correct or delete the information you submitted. Use the support request form and
        choose &quot;Other&quot; as your issue to make a privacy request.
      </p>

      <h2>Browser storage</h2>
      <p>
        This website uses your browser&apos;s session and local storage only to remember whether you have closed or
        submitted the support request popup, so it isn&apos;t shown to you repeatedly. No tracking or advertising
        cookies are used.
      </p>

      <h2>Independence</h2>
      <p>
        {site.name} is an independent support platform and is not affiliated with, endorsed by or sponsored by any
        printer manufacturer.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top of this page shows when it last changed.</p>
    </LegalLayout>
  );
}
