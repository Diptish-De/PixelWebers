"use client";

import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionSafe } from "@/components/motion/use-reduced-motion-safe";
import { ArrowRight, Check, Copy, Loader2, Mail, MessageCircle } from "lucide-react";
import { budgetRanges, projectTypes, timelines, type Option } from "@/data/enquiry-options";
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

/** A gap in the letter. Its width follows what is written, so the sentence closes around it. */
const gap = (text: string, min: number) => ({ width: `${Math.max(min, Math.min(34, text.length + 1.5))}ch` });

/** A gap filled from a list. */
function Choice({
  options,
  value,
  placeholder,
  ...rest
}: { options: Option[]; value: string; placeholder: string } & Omit<ComponentProps<"select">, "value">) {
  const shown = options.find((o) => o.value === value)?.label ?? placeholder;
  return (
    <select {...rest} value={value} className="gap gap-choice" data-empty={!value || undefined} style={gap(shown, 4)}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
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
      document.getElementById(id(first))?.focus();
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
            className="outline-none"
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
                <p className="t-label flex items-center gap-2 text-[#b3261e]">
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
            noValidate
            onSubmit={onSubmit}
            aria-describedby={`${uid}-required-note`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <p id={`${uid}-required-note`} className="sr-only">
              Company, timeline and budget are optional.
            </p>
            <div className="letter">
              <p>
                Hi, I&apos;m{" "}
                <input
                  id={id("name")}
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="gap"
                  aria-label="Your name"
                  placeholder="your name"
                  style={gap(values.name, 9)}
                  value={values.name}
                  onChange={(e) => set("name", e.target.value)}
                  onBlur={() => blur("name")}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errId("name")}
                />{" "}
                from{" "}
                <input
                  id={id("company")}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  className="gap"
                  aria-label="Company or brand (optional)"
                  placeholder="company, if any"
                  style={gap(values.company ?? "", 13)}
                  value={values.company}
                  onChange={(e) => set("company", e.target.value)}
                />
                . I need help with{" "}
                <Choice
                  id={id("projectType")}
                  name="projectType"
                  required
                  aria-label="Project type"
                  options={projectTypes}
                  placeholder="choose a project"
                  value={values.projectType}
                  onChange={(e) => set("projectType", e.target.value)}
                  onBlur={() => blur("projectType")}
                  aria-invalid={errors.projectType ? true : undefined}
                  aria-describedby={errId("projectType")}
                />
                .
              </p>
              <div className="mt-4">
                <label htmlFor={id("message")}>Here&apos;s the idea:</label>
                <textarea
                  id={id("message")}
                  name="message"
                  rows={3}
                  required
                  maxLength={MESSAGE_MAX}
                  className="gap-lines"
                  placeholder="what you're building, who it's for, and what would make it a success"
                  value={values.message}
                  onChange={(e) => set("message", e.target.value)}
                  onBlur={() => blur("message")}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errId("message")}
                />
              </div>
              <p className="mt-3">
                My timeline is{" "}
                <Choice
                  id={id("timeline")}
                  name="timeline"
                  aria-label="Expected timeline (optional)"
                  options={timelines}
                  placeholder="flexible, or…"
                  value={values.timeline ?? ""}
                  onChange={(e) => set("timeline", e.target.value)}
                />{" "}
                and my budget is{" "}
                <Choice
                  id={id("budget")}
                  name="budget"
                  aria-label="Budget range in INR (optional)"
                  options={budgetRanges}
                  placeholder="open for now"
                  value={values.budget ?? ""}
                  onChange={(e) => set("budget", e.target.value)}
                />
                . Write back to{" "}
                <input
                  id={id("email")}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  className="gap"
                  aria-label="Your email address"
                  placeholder="name@company.com"
                  style={gap(values.email, 19)}
                  value={values.email}
                  onChange={(e) => set("email", e.target.value)}
                  onBlur={() => blur("email")}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errId("email")}
                />
                .
              </p>
            </div>

            {status === "error" && serverError ? (
              <div className="mt-6 border border-rgb-r/50 p-4 text-[0.9375rem]" role="alert">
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

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="submit" className="btn btn-solid" disabled={status === "submitting"} aria-disabled={status === "submitting"}>
                {status === "submitting" ? "Sending…" : "Send enquiry"}
                {status === "submitting" ? (
                  <Loader2 className="no-move animate-spin" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ArrowRight strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
              <p className="text-[0.875rem] text-fg-muted">We only use your details to reply to you.</p>
            </div>
            {/* Below the button, so a message appearing never moves it from under the pointer. */}
            <div className="mt-3 min-h-6 text-[0.9375rem] text-[#b3261e]">
              {FIELD_ORDER.map((f) => (
                <p key={f} id={errId(f)}>
                  {errors[f]}
                </p>
              ))}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
