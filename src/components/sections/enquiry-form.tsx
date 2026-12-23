"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";
import { ArrowRight, Check, ChevronDown, Copy, Loader2, Mail, MessageCircle } from "lucide-react";
import { budgetRanges, projectTypes, timelines } from "@/data/enquiry-options";
import {
  MESSAGE_MAX,
  enquirySubject,
  formatEnquiry,
  getEnquiryProvider,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryInput,
} from "@/lib/enquiry";
import { mailtoHref, whatsappHref } from "@/lib/config";
import { ButtonIconGlyph } from "@/components/ui/button-link";
import { PROGRESS_EVENT, type EnquiryProgress } from "./enquiry-lights";
import { PRESELECT_EVENT } from "./start-project-button";

type Status = "idle" | "submitting" | "sent" | "not-configured" | "error";

const EMPTY: EnquiryInput = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
};

const FIELD_ORDER: EnquiryField[] = ["name", "email", "projectType", "message"];

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The error line keeps its space even when empty. If it appeared on blur instead, clicking "Send"
 * from an empty field would push the button out from under the pointer and the click would be lost.
 */
function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <p id={id} className="mt-1.5 min-h-5 text-[0.875rem] leading-5 text-[#ff8a80]" aria-live="off">
      {message ? (
        <>
          <span aria-hidden="true">— </span>
          {message}
        </>
      ) : null}
    </p>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor?: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="t-label flex items-baseline gap-2 text-fg">
      {children}
      {optional ? <span className="normal-case tracking-normal text-fg-muted">(optional)</span> : null}
    </label>
  );
}

export function EnquiryForm() {
  const uid = useId();
  const id = (f: string) => `enquiry-${f}`;
  const errId = (f: string) => `${uid}-${f}-error`;
  const reduce = useReducedMotionSafe();

  const [values, setValues] = useState<EnquiryInput>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [announce, setAnnounce] = useState("");
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Service rows can pre-select a project type.
  useEffect(() => {
    const onPreselect = (e: Event) => {
      const value = (e as CustomEvent<string>).detail;
      if (projectTypes.some((p) => p.value === value)) {
        setValues((v) => ({ ...v, projectType: value }));
        setErrors((er) => ({ ...er, projectType: undefined }));
        setStatus((s) => (s === "sent" || s === "not-configured" ? "idle" : s));
      }
    };
    window.addEventListener(PRESELECT_EVENT, onPreselect);
    return () => window.removeEventListener(PRESELECT_EVENT, onPreselect);
  }, []);

  // Light the wordmark's bars above the form: who you are, what you need, your story.
  useEffect(() => {
    const open = validateEnquiry(values);
    const detail: EnquiryProgress = [
      (open.name ? 0 : 0.5) + (open.email ? 0 : 0.5),
      open.projectType ? 0 : 1,
      open.message ? Math.min(0.8, values.message.trim().length / 40) : 1,
    ];
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail }));
  }, [values]);

  useEffect(() => {
    if (status === "sent" || status === "not-configured") resultRef.current?.focus();
  }, [status]);

  const set = <K extends EnquiryField>(field: K, value: EnquiryInput[K]) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field] || errors[field]) {
      setErrors((er) => ({ ...er, [field]: validateEnquiry(next)[field] }));
    }
  };

  const blur = (field: EnquiryField) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((er) => ({ ...er, [field]: validateEnquiry(values)[field] }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    const found = validateEnquiry(values);
    setErrors(found);
    setTouched({ name: true, email: true, projectType: true, message: true });
    const invalid = FIELD_ORDER.filter((f) => found[f]);
    if (invalid.length) {
      setAnnounce(`Please check ${invalid.length === 1 ? "one field" : `${invalid.length} fields`} before sending.`);
      const first = invalid[0];
      const el =
        first === "projectType"
          ? formRef.current?.querySelector<HTMLInputElement>(`input[name="projectType"]`)
          : document.getElementById(id(first));
      el?.focus();
      return;
    }

    setStatus("submitting");
    setServerError(null);
    setAnnounce("Sending your enquiry…");
    const started = performance.now();
    const result = await getEnquiryProvider().submit(values);
    // Keep the loading state perceptible (real delivery is never faked).
    const elapsed = performance.now() - started;
    if (elapsed < 450) await new Promise((r) => setTimeout(r, 450 - elapsed));

    if (result.status === "sent") {
      setStatus("sent");
      setAnnounce("Your enquiry has been sent.");
    } else if (result.status === "not-configured") {
      setStatus("not-configured");
      setAnnounce("Your enquiry has not been sent. Online enquiries are not connected yet. Use email or WhatsApp instead.");
    } else {
      setStatus("error");
      setServerError(result.message);
      setAnnounce(`Your enquiry could not be sent. ${result.message}`);
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus("idle");
    setCopied(false);
  };

  const body = formatEnquiry(values);
  const mail = mailtoHref(enquirySubject(values), body);
  const whatsapp = whatsappHref(`Hi PixelWebers,\n\n${body}`);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      setAnnounce("Enquiry copied to clipboard.");
    } catch {
      setAnnounce("Copy failed. Please select and copy the text manually.");
    }
  };

  const showResult = status === "sent" || status === "not-configured";

  return (
    <div className="relative">
      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {showResult ? (
          <motion.div
            key="result"
            ref={resultRef}
            tabIndex={-1}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="rounded-[4px] border border-line bg-surface p-6 outline-none md:p-10"
          >
            {status === "sent" ? (
              <>
                <span className="grid size-12 place-items-center rounded-full bg-rgb-g text-ink" aria-hidden="true">
                  <Check className="size-6" strokeWidth={2} />
                </span>
                <h3 className="t-h2 mt-8 text-fg">
                  Thank you, <span className="font-serif italic">{values.name.trim().split(" ")[0]}.</span>
                </h3>
                <p className="t-lead mt-4 max-w-[44ch] text-fg-muted">
                  Your message is with us. One of the founders will reply to{" "}
                  <span className="text-fg">{values.email.trim()}</span>.
                </p>
                <button type="button" onClick={reset} className="t-label link-static mt-10 text-fg">
                  Send another enquiry
                </button>
              </>
            ) : (
              <>
                <p className="t-label flex items-center gap-2 text-rgb-r">
                  <span className="inline-block size-1.5 rounded-full bg-rgb-r" aria-hidden="true" />
                  Not sent yet
                </p>
                <h3 className="t-h2 mt-6 text-fg">Almost there.</h3>
                <p className="t-lead mt-4 max-w-[48ch] text-fg-muted">
                  Online enquiries aren&apos;t connected on this site yet, so{" "}
                  <span className="text-fg">your message has not been sent.</span> Your enquiry is ready to go,
                  so send it in one tap:
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {mail ? (
                    <a href={mail} className="btn btn-solid">
                      Send via email<ButtonIconGlyph icon={<Mail className="no-move" strokeWidth={1.75} aria-hidden="true" />} />
                    </a>
                  ) : null}
                  {whatsapp ? (
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      Send via WhatsApp<ButtonIconGlyph icon={<MessageCircle className="no-move" strokeWidth={1.75} aria-hidden="true" />} />
                    </a>
                  ) : null}
                  <button type="button" onClick={copy} className="btn btn-ghost">
                    {copied ? "Copied" : "Copy message"}
                    {copied ? (
                      <Check className="no-move" strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Copy className="no-move" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </button>
                </div>
                {!mail && !whatsapp && process.env.NODE_ENV !== "production" ? (
                  <p className="mt-6 border border-dashed border-line p-4 text-[0.875rem] text-fg-muted">
                    Developer note: set <code className="text-fg">email</code> / <code className="text-fg">whatsapp</code> in{" "}
                    <code className="text-fg">src/config/site.ts</code>, or{" "}
                    <code className="text-fg">NEXT_PUBLIC_ENQUIRY_ENDPOINT</code> to deliver enquiries directly.
                  </p>
                ) : null}
                <button type="button" onClick={() => setStatus("idle")} className="t-label link-static mt-10 text-fg">
                  Edit enquiry
                </button>
              </>
            )}
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            aria-describedby={`${uid}-required-note`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="grid gap-x-(--gutter) gap-y-6 md:grid-cols-2"
          >
            <p id={`${uid}-required-note`} className="text-[0.875rem] text-fg-muted md:col-span-2">
              Fields marked optional can be skipped. Everything else helps us reply properly.
            </p>

            <div>
              <Label htmlFor={id("name")}>Full name</Label>
              <input
                id={id("name")}
                name="name"
                type="text"
                autoComplete="name"
                required
                className="field-input"
                placeholder="Your name"
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
                onBlur={() => blur("name")}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errId("name")}
              />
              <FieldError id={errId("name")} message={errors.name} />
            </div>

            <div>
              <Label htmlFor={id("email")}>Email address</Label>
              <input
                id={id("email")}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                className="field-input"
                placeholder="name@company.com"
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                onBlur={() => blur("email")}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errId("email")}
              />
              <FieldError id={errId("email")} message={errors.email} />
            </div>

            <div>
              <Label htmlFor={id("company")} optional>
                Company / brand
              </Label>
              <input
                id={id("company")}
                name="company"
                type="text"
                autoComplete="organization"
                className="field-input"
                placeholder="What should we call your business?"
                value={values.company}
                onChange={(e) => set("company", e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor={id("timeline")} optional>
                Expected timeline
              </Label>
              <div className="relative">
                <select
                  id={id("timeline")}
                  name="timeline"
                  className="field-input appearance-none pr-10 [color-scheme:dark]"
                  value={values.timeline}
                  onChange={(e) => set("timeline", e.target.value)}
                >
                  <option value="">Choose a timeline</option>
                  {timelines.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 top-1/2 size-5 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
              </div>
            </div>

            <fieldset
              className="md:col-span-2"
              aria-describedby={errId("projectType")}
              aria-invalid={errors.projectType ? true : undefined}
            >
              <legend className="t-label mb-4 text-fg">Project type</legend>
              <div className="flex flex-wrap gap-2">
                {projectTypes.map((p) => (
                  <label key={p.value} className="relative">
                    <input
                      type="radio"
                      name="projectType"
                      value={p.value}
                      checked={values.projectType === p.value}
                      onChange={() => {
                        set("projectType", p.value);
                        setErrors((er) => ({ ...er, projectType: undefined }));
                      }}
                      className="chip-input peer absolute inset-0 size-full cursor-pointer opacity-0"
                    />
                    <span className="chip">
                      {p.label}
                    </span>
                  </label>
                ))}
              </div>
              <FieldError id={errId("projectType")} message={errors.projectType} />
            </fieldset>

            <fieldset className="md:col-span-2" aria-describedby={`${uid}-budget-hint`}>
              <legend className="t-label mb-2 flex items-baseline gap-2 text-fg">
                Budget range <span className="normal-case tracking-normal text-fg-muted">(optional)</span>
              </legend>
              <p id={`${uid}-budget-hint`} className="mb-4 text-[0.875rem] text-fg-muted">
                Indicative, in INR. It helps us shape the right proposal. It&apos;s not a price list.
              </p>
              <div className="flex flex-wrap gap-2">
                {budgetRanges.map((b) => (
                  <label key={b.value} className="relative">
                    <input
                      type="radio"
                      name="budget"
                      value={b.value}
                      checked={values.budget === b.value}
                      onChange={() => set("budget", b.value)}
                      className="chip-input peer absolute inset-0 size-full cursor-pointer opacity-0"
                    />
                    <span className="chip">
                      {b.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="md:col-span-2">
              <div className="flex items-baseline justify-between gap-4">
                <Label htmlFor={id("message")}>Project description</Label>
                <span className="text-[0.8125rem] tabular-nums text-fg-muted" aria-hidden="true">
                  {values.message.length}/{MESSAGE_MAX}
                </span>
              </div>
              <textarea
                id={id("message")}
                name="message"
                rows={5}
                required
                maxLength={MESSAGE_MAX}
                className="field-input"
                placeholder="What are you building, who is it for, and what would make it a success?"
                value={values.message}
                onChange={(e) => set("message", e.target.value)}
                onBlur={() => blur("message")}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errId("message")}
              />
              <FieldError id={errId("message")} message={errors.message} />
            </div>

            {status === "error" && serverError ? (
              <div className="border border-rgb-r/50 p-4 text-[0.9375rem] md:col-span-2" role="alert">
                <p className="text-fg">Your enquiry wasn&apos;t sent.</p>
                <p className="mt-1 text-fg-muted">
                  {serverError} Please try again{mail ? ", or email us directly" : ""}.
                </p>
                {mail ? (
                  <a href={mail} className="t-label link-static mt-3 inline-block text-fg">
                    Send via email instead
                  </a>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-col-reverse gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between md:col-span-2">
              <p className="max-w-sm text-[0.875rem] text-fg-muted">
                We only use your details to reply to this enquiry.
              </p>
              <button type="submit" className="btn btn-solid self-start sm:self-auto" disabled={status === "submitting"} aria-disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : "Send enquiry"}
                {status === "submitting" ? (
                  <Loader2 className="no-move animate-spin" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ArrowRight strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
