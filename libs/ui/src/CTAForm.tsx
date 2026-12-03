"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./ArrowRightIcon";
import { pushDataLayer } from "./dataLayer";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

const DEFAULT_TOPICS = [
  "Choose a topic",
  "Looking for a job",
  "I offer services",
  "I am a B2B Client, free quote and/or consultation",
  "AI Transformation",
  "Other",
] as const;

/** Every user-visible text of the form. Plain strings only (passed from server to client). */
export interface CTAFormLabels {
  heading: string;
  subheading: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  topicLabel: string;
  /** Options of the topic select; the first one is the "choose" placeholder */
  topics: readonly string[];
  briefLabel: string;
  briefPlaceholder: string;
  uploadLabel: string;
  uploadHint: string;
  /** Screen-reader label of the remove-file button; `{name}` is replaced with the file name */
  removeFile: string;
  /** Consent sentence: `consentBefore` + link(`consentLink` → `privacyHref`) + `consentAfter` */
  consentBefore: string;
  consentLink: string;
  consentAfter: string;
  privacyHref: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successText: string;
  /** Shown when the action fails without its own message */
  genericError: string;
  /** Shown when the action throws */
  unexpectedError: string;
}

export const CTA_FORM_LABELS_EN: CTAFormLabels = {
  heading: "Book your free consultation",
  subheading: "No commitment · Reply within 24h",
  nameLabel: "Full Name",
  namePlaceholder: "Name",
  emailLabel: "Email Address",
  emailPlaceholder: "Email",
  phoneLabel: "Phone Number",
  phonePlaceholder: "Phone number (+xx)",
  topicLabel: "Topic of Interest",
  topics: DEFAULT_TOPICS,
  briefLabel: "Project Brief",
  briefPlaceholder: "Tell us about your situation - what are you looking to achieve?",
  uploadLabel: "Upload RFP or Specs",
  uploadHint: "PDF, DOC, XLS, PNG, JPG (max 10MB / file)",
  removeFile: "Remove {name}",
  consentBefore: "I agree to the processing of my personal data in accordance with the ",
  consentLink: "Privacy Policy",
  consentAfter: ".",
  privacyHref: "/privacy-policy",
  submit: "Send a message",
  submitting: "Sending…",
  successTitle: "Thank you for reaching out!",
  successText: "We'll get back to you within 24 hours.",
  genericError: "Something went wrong. Please try again.",
  unexpectedError: "An unexpected error occurred. Please try again later.",
};

export interface CTAFormProps {
  submitAction: (
    formData: FormData,
  ) => Promise<{ success: boolean; error?: string; code?: string }>;
  topics?: readonly string[];
  /** Overrides for built-in texts (defaults: English, see CTA_FORM_LABELS_EN) */
  labels?: Partial<CTAFormLabels>;
}

export function CTAForm({ submitAction, topics, labels }: CTAFormProps) {
  const l = { ...CTA_FORM_LABELS_EN, ...labels };
  const formTopics = topics ?? l.topics;
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function removeFile(index: number) {
    const next = files.filter((_, i) => i !== index);
    setFiles(next);
    if (fileInputRef.current) {
      const dt = new DataTransfer();
      next.forEach((f) => dt.items.add(f));
      fileInputRef.current.files = dt.files;
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    formData.set("source", window.location.pathname + window.location.search);

    // GTM listens for `form_submit_success` / `form_submit_error` (Custom Event triggers)
    // and fires the GA4 lead tags off them. No PII: topic is a fixed-list value.
    const trackingPayload = {
      form_name: "cta_contact",
      form_topic: String(formData.get("topic") ?? ""),
      has_attachments: files.length > 0,
      page_path: window.location.pathname,
    };

    try {
      const result = await submitAction(formData);

      if (result.success) {
        pushDataLayer({ event: "form_submit_success", ...trackingPayload });
        setSubmitted(true);
      } else {
        // Only the stable code goes to analytics; `result.error` can contain user file names.
        pushDataLayer({
          event: "form_submit_error",
          ...trackingPayload,
          error_code: result.code ?? "unknown",
        });
        setError(result.error ?? l.genericError);
      }
    } catch {
      pushDataLayer({ event: "form_submit_error", ...trackingPayload, error_code: "exception" });
      setError(l.unexpectedError);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg bg-white p-10 text-center">
        <p className="font-heading text-xl font-bold text-dark">
          {l.successTitle}
        </p>
        <p className="mt-2 text-dark/70">
          {l.successText}
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded border border-dark/10 bg-gray-bg px-4 py-3 text-sm text-dark placeholder:text-dark/70 focus:border-primary-blue focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg bg-white p-8 lg:p-10"
    >
      <h3 className="font-heading text-2xl font-bold text-primary-blue">
        {l.heading}
      </h3>
      <p className="mt-1 text-sm text-dark/70">
        {l.subheading}
      </p>

      {error && (
        <div className="mt-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-5">
        {/* Row 1: Name + Email */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="ctaform-name" className="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-wider text-dark/70">
              {l.nameLabel}
            </label>
            <input
              id="ctaform-name"
              type="text"
              name="name"
              placeholder={l.namePlaceholder}
              required
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="ctaform-email" className="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-wider text-dark/70">
              {l.emailLabel}
            </label>
            <input
              id="ctaform-email"
              type="email"
              name="email"
              placeholder={l.emailPlaceholder}
              required
              className={inputClass}
            />
          </div>
        </div>

        {/* Row 2: Phone + Topic */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="ctaform-phone" className="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-wider text-dark/70">
              {l.phoneLabel}
            </label>
            <input
              id="ctaform-phone"
              type="tel"
              name="phone"
              placeholder={l.phonePlaceholder}
              required
              pattern="[0-9()#&+*\-=. ]+"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="ctaform-topic" className="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-wider text-dark/70">
              {l.topicLabel}
            </label>
            <select id="ctaform-topic" name="topic" className={inputClass}>
              {formTopics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 3: Message */}
        <div>
          <label htmlFor="ctaform-brief" className="mb-1.5 block font-ui text-[11px] font-semibold uppercase tracking-wider text-dark/70">
            {l.briefLabel}
          </label>
          <textarea
            id="ctaform-brief"
            name="message"
            placeholder={l.briefPlaceholder}
            rows={4}
            className={inputClass}
          />
        </div>

        {/* File upload */}
        <div className="rounded border-2 border-dashed border-dark/10 bg-gray-bg px-4 py-3">
          <label className="flex cursor-pointer items-center gap-3 text-sm text-dark/70">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 text-dark/50" aria-hidden="true">
              <path d="M17.5 12.5V15.83a1.67 1.67 0 01-1.67 1.67H4.17a1.67 1.67 0 01-1.67-1.67V12.5M14.17 6.67L10 2.5M10 2.5L5.83 6.67M10 2.5v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>
              <strong className="text-dark/70">{l.uploadLabel}</strong>
              <span className="ml-2 text-xs">{l.uploadHint}</span>
            </span>
            <input
              ref={fileInputRef}
              type="file"
              name="file"
              multiple
              accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg,.webp,.txt"
              onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              className="hidden"
            />
          </label>
          {files.length > 0 && (
            <ul className="mt-3 space-y-1.5 border-t border-dark/10 pt-3">
              {files.map((f, i) => (
                <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 text-xs text-dark/80">
                  <span className="truncate">
                    <span className="font-medium">{f.name}</span>
                    <span className="ml-2 text-dark/50">{formatBytes(f.size)}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(i)}
                    aria-label={l.removeFile.replace("{name}", f.name)}
                    className="shrink-0 text-dark/50 transition hover:text-primary-red"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" clipRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* GDPR */}
        <label htmlFor="ctaform-consent" className="flex items-start gap-2 text-xs text-dark/70">
          <input
            id="ctaform-consent"
            type="checkbox"
            name="gdpr"
            required
            className="mt-0.5 shrink-0"
          />
          <span>
            {l.consentBefore}
            <Link href={l.privacyHref} className="text-primary-blue underline">
              {l.consentLink}
            </Link>
            {l.consentAfter}
          </span>
        </label>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-red px-6 py-4 font-ui text-sm font-semibold text-white transition-colors hover:bg-primary-red/90 disabled:opacity-60"
        >
          {submitting ? l.submitting : l.submit}
          {!submitting && <ArrowRightIcon stroke="white" />}
        </button>
      </div>
    </form>
  );
}
