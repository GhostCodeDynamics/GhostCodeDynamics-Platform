import { useState } from "react";
import { CheckCircle2, Loader2, ArrowUpRight } from "lucide-react";
import { apiClient, apiErrorMessage } from "../services/apiClient";

/**
 * Accessible, validated contact form wired to the live backend (/contact).
 * Preserves existing validation rules and error handling.
 */
export function QuickContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "project",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!values.name.trim()) errs.name = "Please enter your name";
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errs.email = "Enter a valid email address";
    }
    if (values.phone.trim().length < 10 || values.phone.trim().length > 15) {
      errs.phone = "Enter a valid mobile number";
    }
    if (values.message.trim().length < 10) {
      errs.message = "Share a short summary (at least 10 characters)";
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setFormError("");
    setIsSending(true);
    try {
      await apiClient.post("/contact", {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        topic: values.topic,
        message: values.message.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setFormError(apiErrorMessage(err, "Could not send your message. Please try again."));
    } finally {
      setIsSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#9187F2]/35 bg-[#111116] p-8 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-[#9187F2]" />
        <h3 className="mt-4 font-display text-xl font-semibold text-white">
          Conversation started.
        </h3>
        <p className="mt-2 text-sm text-[#a8abb8]">
          Thank you, {values.name}. We&apos;ll review your note and reply to{" "}
          <span className="text-white">{values.email}</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setValues({ name: "", email: "", phone: "", topic: "project", message: "" });
          }}
          className="mt-6 rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-white transition hover:border-[#9187F2]"
        >
          Send another message
        </button>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-[#9187F2] focus:ring-2 focus:ring-[#9187F2]/25 dark:border-white/[0.12] dark:bg-[#0b0b10] dark:text-white";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-border bg-card p-6 sm:p-8 dark:border-white/[0.1] dark:bg-[#111116]"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qc-name" className="text-xs font-medium text-foreground dark:text-white/90">
            Full name
          </label>
          <input
            id="qc-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={onChange("name")}
            placeholder="Your name"
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="qc-email" className="text-xs font-medium text-foreground dark:text-white/90">
            Email address
          </label>
          <input
            id="qc-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={onChange("email")}
            placeholder="you@company.com"
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="qc-phone" className="text-xs font-medium text-foreground dark:text-white/90">
            Phone / WhatsApp
          </label>
          <input
            id="qc-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={onChange("phone")}
            placeholder="+91 ..."
            className={inputClass}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="qc-topic" className="text-xs font-medium text-foreground dark:text-white/90">
            Inquiry type
          </label>
          <select
            id="qc-topic"
            name="topic"
            value={values.topic}
            onChange={onChange("topic")}
            className={inputClass}
          >
            <option value="project">Project Inquiry</option>
            <option value="collab">Collaboration</option>
            <option value="mentorship">Mentorship</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="qc-message" className="text-xs font-medium text-foreground dark:text-white/90">
          Tell us about your idea
        </label>
        <textarea
          id="qc-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={onChange("message")}
          placeholder="Goals, timeline, or key features you have in mind..."
          className={inputClass}
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
      </div>

      {formError && (
        <p role="alert" className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSending}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#08080A] px-6 py-3.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60 dark:bg-white dark:text-[#08080A]"
      >
        {isSending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            Start a Conversation
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
