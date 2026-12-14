"use client";

import SupportForm from "./SupportForm";
import { useSupport } from "./SupportProvider";

export default function ContactFormPanel() {
  const { markSubmitted } = useSupport();

  return (
    <SupportForm
      onSubmitted={markSubmitted}
      className="p-5 sm:p-8"
      successClassName="flex flex-col items-center px-6 py-12 text-center sm:px-10"
    />
  );
}
