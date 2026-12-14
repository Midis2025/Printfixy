"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CircleCheckBig, CircleExclamationPoint, LoaderCircle, LockKeyhole, Send } from "lucide-react";
import {
  ISSUE_TYPES,
  LIMITS,
  PRINTER_TYPES,
  sanitizeInput,
  validateField,
  validateInput,
  type FieldErrors,
  type IssueType,
  type SupportRequestInput,
} from "@/lib/validation";

export type SupportFormProps = {
  presetIssue?: IssueType;
  onSubmitted?: () => void;
  onCancel?: () => void;
  onNavigate?: () => void;
  firstFieldRef?: RefObject<HTMLInputElement | null>;
  className?: string;
  successClassName?: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const EMPTY: SupportRequestInput = {
  full_name: "",
  email: "",
  phone: "",
  printer_type: "",
  printer_model: "",
  issue_type: "",
  issue_description: "",
};

export default function SupportForm({
  presetIssue,
  onSubmitted,
  onCancel,
  onNavigate,
  firstFieldRef,
  className = "px-5 py-6 sm:px-7",
  successClassName = "flex flex-col items-center px-6 py-10 text-center sm:px-10",
}: SupportFormProps) {
  const uid = useId();
  const [values, setValues] = useState<SupportRequestInput>({ ...EMPTY, issue_type: presetIssue ?? "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof SupportRequestInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const formRef = useRef<HTMLFormElement>(null);

  function update(field: keyof SupportRequestInput, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field]) setErrors((e) => ({ ...e, [field]: validateField(field, value.trim()) }));
  }

  function blur(field: keyof SupportRequestInput) {
    // Only validate on blur once the visitor has typed something. Showing
    // "required" errors for untouched empty fields shifts the layout and can
    // swallow the click on the submit button. Submit still validates everything.
    if (!values[field].trim() && !touched[field]) return;
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validateField(field, values[field].trim()) }));
  }

  function resetForm() {
    setValues({ ...EMPTY, issue_type: presetIssue ?? "" });
    setErrors({});
    setTouched({});
    setStatus("idle");
    setServerMessage("");
    setHoneypot("");
    setStartedAt(Date.now());
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;

    const clean = sanitizeInput(values as unknown as Record<string, unknown>);
    const found = validateInput(clean);
    setErrors(found);
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])));
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/support-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, website: honeypot, form_started_at: startedAt }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string; errors?: FieldErrors };
      if (res.ok && data.ok) {
        setStatus("success");
        onSubmitted?.();
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerMessage(data.message || "We couldn't submit your request. Please try again.");
      setStatus("error");
    } catch {
      setServerMessage("We couldn't reach the server. Please check your internet connection and try again.");
      setStatus("error");
    }
  }

  const fieldId = (field: string) => `${uid}-${field}`;

  const fieldProps = (field: keyof SupportRequestInput) => ({
    id: fieldId(field),
    name: field,
    value: values[field],
    "aria-invalid": errors[field] ? true : undefined,
    "aria-required": field !== "printer_model",
    "aria-describedby": errors[field] ? `${fieldId(field)}-error` : undefined,
    onBlur: () => blur(field),
  });

  if (status === "success") {
    return (
      <div className={successClassName}>
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50"
        >
          <CircleCheckBig className="h-8 w-8" aria-hidden="true" />
        </motion.span>
        <h3 className="mt-5 text-lg font-bold text-ink">Thanks, {values.full_name.split(" ")[0]}.</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted" role="status">
          Your request about <strong className="text-ink">{values.issue_type.toLowerCase()}</strong> has been
          submitted. The support team can review it and follow up using the contact details you provided.
        </p>
        {onCancel ? (
          <button type="button" onClick={onCancel} className="btn btn-primary mt-7">
            Done
          </button>
        ) : (
          <button type="button" onClick={resetForm} className="btn btn-outline mt-7">
            Submit Another Request
          </button>
        )}
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className={className}>
      {/* Honeypot: hidden from people and assistive tech */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={fieldId("website")}>Website</label>
        <input
          id={fieldId("website")}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
        <Field label="Full Name" htmlFor={fieldId("full_name")} error={errors.full_name} required>
          <input
            ref={firstFieldRef}
            type="text"
            autoComplete="name"
            maxLength={LIMITS.full_name.max}
            placeholder="Jane Smith"
            className="field"
            {...fieldProps("full_name")}
            onChange={(e) => update("full_name", e.target.value)}
          />
        </Field>
        <Field label="Email Address" htmlFor={fieldId("email")} error={errors.email} required>
          <input
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={LIMITS.email.max}
            placeholder="you@example.com"
            className="field"
            {...fieldProps("email")}
            onChange={(e) => update("email", e.target.value)}
          />
        </Field>
        <Field label="Phone Number" htmlFor={fieldId("phone")} error={errors.phone} required>
          <input
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={LIMITS.phone.max}
            placeholder="(555) 123-4567"
            className="field"
            {...fieldProps("phone")}
            onChange={(e) => update("phone", e.target.value)}
          />
        </Field>
        <Field label="Printer Type" htmlFor={fieldId("printer_type")} error={errors.printer_type} required>
          <select
            className="field"
            {...fieldProps("printer_type")}
            onChange={(e) => update("printer_type", e.target.value)}
          >
            <option value="" disabled>
              Select printer type
            </option>
            {PRINTER_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Printer Model" htmlFor={fieldId("printer_model")} error={errors.printer_model} optional>
          <input
            type="text"
            autoComplete="off"
            maxLength={LIMITS.printer_model.max}
            placeholder="If known"
            className="field"
            {...fieldProps("printer_model")}
            onChange={(e) => update("printer_model", e.target.value)}
          />
        </Field>
        <Field label="Select Your Issue" htmlFor={fieldId("issue_type")} error={errors.issue_type} required>
          <select
            className="field"
            {...fieldProps("issue_type")}
            onChange={(e) => update("issue_type", e.target.value)}
          >
            <option value="" disabled>
              Select an issue
            </option>
            {ISSUE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field
            label="Describe Your Problem"
            htmlFor={fieldId("issue_description")}
            error={errors.issue_description}
            required
          >
            <textarea
              rows={4}
              maxLength={LIMITS.issue_description.max}
              placeholder="What happens, any error messages, and what you've already tried."
              className="field"
              {...fieldProps("issue_description")}
              onChange={(e) => update("issue_description", e.target.value)}
            />
          </Field>
          <p className="mt-1.5 text-right text-xs text-slate-400">
            {values.issue_description.length}/{LIMITS.issue_description.max}
          </p>
        </div>
      </div>

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mt-4 flex gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <CircleExclamationPoint className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverMessage}</span>
        </div>
      )}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-xs leading-relaxed text-muted sm:max-w-[16rem]">
          <LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Used only to respond to your request. See our{" "}
            <Link
              href="/privacy-policy"
              onClick={onNavigate}
              className="font-medium text-brand underline-offset-2 hover:underline"
            >
              Privacy Policy
            </Link>
            . Please don&apos;t include passwords or payment details.
          </span>
        </p>
        <div className="flex flex-col-reverse gap-3 min-[440px]:flex-row">
          {onCancel && (
            <button type="button" onClick={onCancel} className="btn btn-outline min-[440px]:flex-1 sm:flex-none">
              Close
            </button>
          )}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn btn-primary disabled:cursor-wait disabled:opacity-80 min-[440px]:flex-[2] sm:flex-none"
          >
            {status === "submitting" ? (
              <>
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              <>
                Submit Support Request
                <Send className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  required,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-center gap-1 text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="text-brand" aria-hidden="true">
            *
          </span>
        )}
        {optional && <span className="font-normal text-slate-400">(Optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
