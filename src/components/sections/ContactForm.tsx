"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  contactSchema,
  SERVICE_OPTIONS,
  type ContactFormValues,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/cn";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

interface ContactFormProps {
  defaultService?: ContactFormValues["service"];
}

export function ContactForm({ defaultService = "General Inquiry" }: ContactFormProps) {
  const [form, setForm] = useState<ContactFormValues>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: SERVICE_OPTIONS.includes(defaultService) ? defaultService : "General Inquiry",
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<
    | { type: "idle" }
    | { type: "success"; message: string }
    | { type: "error"; message: string; unconfigured?: boolean }
  >({ type: "idle" });

  function updateField<K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "idle" });

    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues;
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setStatus({
        type: "error",
        message: "Please review the highlighted fields and try again.",
      });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json().catch(() => null)) as {
        message?: string;
        errors?: FieldErrors;
        code?: string;
      } | null;

      if (!response.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setStatus({
          type: "error",
          message:
            data?.message ||
            "We could not deliver your message right now. Please contact us directly via email or phone.",
          unconfigured: data?.code === "EMAIL_NOT_CONFIGURED",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          data?.message ||
          "Thank you. Your inquiry has been delivered to our team, and we will respond during business hours.",
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "General Inquiry",
        message: "",
        website: "",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please try again or reach us directly at info@teksynk.com.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputBase =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-navy placeholder:text-muted transition focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border bg-white p-6 shadow-[0_24px_65px_-36px_rgba(16,24,40,0.16)] sm:p-9"
    >
      <div className="mb-7">
        <h2 className="font-display text-2xl font-bold text-navy">
          Tell us about your project
        </h2>
        <p className="mt-1.5 text-sm text-body">
          Share your goals, timeline, or product interest. Fields marked * are required.
        </p>
      </div>

      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-navy">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(inputBase, errors.name && "border-red-400 focus:border-red-500 focus:ring-red-100")}
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-navy">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(inputBase, errors.email && "border-red-400 focus:border-red-500 focus:ring-red-100")}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-navy">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={cn(inputBase, errors.phone && "border-red-400 focus:border-red-500 focus:ring-red-100")}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 text-xs text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-xs font-semibold text-navy">
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Your company name"
            value={form.company}
            onChange={(e) => updateField("company", e.target.value)}
            className={inputBase}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="service" className="mb-1.5 block text-xs font-semibold text-navy">
          How can we help? *
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={(e) =>
            updateField("service", e.target.value as ContactFormValues["service"])
          }
          className={inputBase}
        >
          {SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-navy">
          Project Details *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your current workflow, what you want to build or improve, and your preferred timeline..."
          value={form.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(
            inputBase,
            "resize-y min-h-[130px]",
            errors.message && "border-red-400 focus:border-red-500 focus:ring-red-100"
          )}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      {status.type === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <p>{status.message}</p>
        </div>
      )}

      {status.type === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p>{status.message}</p>
            {status.unconfigured && (
              <p className="mt-1.5 text-xs text-red-700">
                Direct email:{" "}
                <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold underline">
                  {SITE_CONFIG.email}
                </a>{" "}
                · Phone:{" "}
                <a href={SITE_CONFIG.phoneHref} className="font-semibold underline">
                  {SITE_CONFIG.phone}
                </a>
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Inquiry...
            </>
          ) : (
            <>
              Send Message
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="text-xs text-muted">
          We respond during business hours ({SITE_CONFIG.hours}).
        </p>
      </div>
    </form>
  );
}
