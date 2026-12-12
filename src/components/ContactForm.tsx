import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, Mail } from "lucide-react";
import {
  contactFormSchema,
  PROJECT_SUBJECT_OPTIONS,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

interface ApiResponse {
  ok: boolean;
  message?: string;
  code?: "NOT_CONFIGURED" | "RATE_LIMITED" | "VALIDATION_ERROR" | "DELIVERY_ERROR";
  fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
}

export function ContactForm({ defaultSubject }: { defaultSubject?: string }) {
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverFeedback, setServerFeedback] = useState<string>("");
  const [isUnconfigured, setIsUnconfigured] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: defaultSubject ?? "Brand Identity Design",
      message: "",
      companyWebsite: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState("submitting");
    setServerFeedback("");
    setIsUnconfigured(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as ApiResponse;

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          for (const [field, msg] of Object.entries(payload.fieldErrors)) {
            if (msg) {
              setError(field as keyof ContactFormValues, { message: msg });
            }
          }
        }
        if (payload.code === "NOT_CONFIGURED") {
          setIsUnconfigured(true);
        }
        setSubmitState("error");
        setServerFeedback(
          payload.message ??
            `Unable to send your message right now. Please email ${SITE.email} directly.`,
        );
        return;
      }

      setSubmitState("success");
      setServerFeedback(
        payload.message ??
          "Your message has been sent. I usually reply within 1–2 business days.",
      );
      reset({
        name: "",
        email: "",
        subject: defaultSubject ?? "Brand Identity Design",
        message: "",
        companyWebsite: "",
      });
    } catch {
      setSubmitState("error");
      setServerFeedback(
        `A network error occurred while sending your message. Please email ${SITE.email} directly.`,
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Honeypot trap hidden from real users and assistive tech */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company-website">Company Website</label>
        <input
          id="contact-company-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block type-meta text-muted-foreground"
          >
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={cn(
              "w-full rounded-[2px] border bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:outline-none",
              errors.name ? "border-destructive" : "border-border",
            )}
            {...register("name")}
          />
          {errors.name && (
            <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block type-meta text-muted-foreground"
          >
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={cn(
              "w-full rounded-[2px] border bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:outline-none",
              errors.email ? "border-destructive" : "border-border",
            )}
            {...register("email")}
          />
          {errors.email && (
            <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-2 block type-meta text-muted-foreground"
        >
          Project Type / Subject <span className="text-accent">*</span>
        </label>
        <select
          id="contact-subject"
          aria-invalid={errors.subject ? "true" : "false"}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={cn(
            "w-full rounded-[2px] border bg-surface/60 px-4 py-3 text-sm text-foreground transition-colors focus:border-accent focus:outline-none",
            errors.subject ? "border-destructive" : "border-border",
          )}
          {...register("subject")}
        >
          {PROJECT_SUBJECT_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-background text-foreground">
              {option}
            </option>
          ))}
        </select>
        {errors.subject && (
          <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-destructive">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block type-meta text-muted-foreground"
        >
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={6}
          placeholder="Share what you are building, your timeline, and what kind of design support you are looking for."
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={cn(
            "w-full resize-y rounded-[2px] border bg-surface/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:outline-none",
            errors.message ? "border-destructive" : "border-border",
          )}
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-destructive">
            {errors.message.message}
          </p>
        )}
      </div>

      {submitState === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-[2px] border border-success/40 bg-surface p-4 text-sm text-foreground"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
          <div>
            <p className="font-medium">Message delivered</p>
            <p className="mt-0.5 text-muted-foreground">{serverFeedback}</p>
          </div>
        </div>
      )}

      {submitState === "error" && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-3 rounded-[2px] border border-destructive/50 bg-surface p-4 text-sm text-foreground"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
          <div className="space-y-2">
            <p className="font-medium">
              {isUnconfigured ? "Email service not yet configured" : "Could not deliver message"}
            </p>
            <p className="text-muted-foreground">{serverFeedback}</p>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-accent-text underline underline-offset-4"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open mail app ({SITE.email})</span>
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={submitState === "submitting"}
          data-cursor="SEND"
          className="group inline-flex items-center justify-center gap-2.5 rounded-[2px] bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitState === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending inquiry...</span>
            </>
          ) : (
            <>
              <span>Send inquiry</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <a
          href={`mailto:${SITE.email}`}
          className="inline-flex items-center gap-2 type-body-sm text-muted-foreground transition-colors hover:text-accent-text"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Or email {SITE.email}</span>
        </a>
      </div>
    </form>
  );
}
