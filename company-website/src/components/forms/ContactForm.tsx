import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  contactFormSchema,
  contactServices,
  type ContactFormValues,
} from "../lib/validation";
import { contactChannels } from "../data/siteData";
import { useAppStore } from "../store/useAppStore";
import { playRobotWaveSound } from "../lib/sound";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

export default function ContactForm() {
  const soundEnabled = useAppStore((s) => s.soundEnabled);
  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: contactServices[0],
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = contactFormSchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues | undefined;
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    playRobotWaveSound(soundEnabled);

    const { name, company, email, phone, service, message } = parsed.data;
    const chosenService =
      service === "Select a specific service" ? "General Inquiry" : service;
    const subject = encodeURIComponent(
      `[AIOM Inquiry] ${chosenService} â€” ${name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company || "N/A"}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nService Interest: ${chosenService}\n\nProject Details:\n${message}`
    );
    window.location.href = `mailto:${contactChannels.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-name"
            className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
          >
            Full Name
          </label>
          <input
            id="cf-name"
            type="text"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            placeholder="John Doe"
            className="min-h-[44px] w-full rounded-xl border-[1.5px] border-[#CBD5E1] bg-white px-4 py-2.5 text-[14.5px] text-[#111827] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-company"
            className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
          >
            Company
          </label>
          <input
            id="cf-company"
            type="text"
            value={values.company}
            onChange={(e) => setValues({ ...values, company: e.target.value })}
            placeholder="Acme Corp"
            className="min-h-[44px] w-full rounded-xl border-[1.5px] border-[#CBD5E1] bg-white px-4 py-2.5 text-[14.5px] text-[#111827] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-email"
            className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
          >
            Email Address
          </label>
          <input
            id="cf-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            placeholder="you@company.com"
            className="min-h-[44px] w-full rounded-xl border-[1.5px] border-[#CBD5E1] bg-white px-4 py-2.5 text-[14.5px] text-[#111827] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-phone"
            className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
          >
            Phone Number
          </label>
          <input
            id="cf-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="+60 11-2662 5411"
            className="min-h-[44px] w-full rounded-xl border-[1.5px] border-[#CBD5E1] bg-white px-4 py-2.5 text-[14.5px] text-[#111827] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="cf-service"
          className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
        >
          Service Interest
        </label>
        <select
          id="cf-service"
          value={values.service}
          onChange={(e) =>
            setValues({
              ...values,
              service: e.target.value as ContactFormValues["service"],
            })
          }
          className="min-h-[44px] w-full rounded-xl border-[1.5px] border-[#CBD5E1] bg-white px-4 py-2.5 text-[14.5px] text-[#111827] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
        >
          {contactServices.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="cf-message"
          className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
        >
          Project Details
        </label>
        <textarea
          id="cf-message"
          rows={4}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          placeholder="Tell us about your project timeline, goals, or requirements..."
          className="w-full resize-y rounded-xl border-[1.5px] border-[#CBD5E1] bg-white px-4 py-3 text-[14.5px] text-[#111827] outline-none transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100"
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
            {errors.message}
          </p>
        )}
      </div>

      <motion.button
        type="submit"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(15,118,110,0.28)] transition-shadow hover:shadow-[0_14px_30px_rgba(15,118,110,0.36)]"
      >
        <span>Send Message</span>
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      </motion.button>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs font-medium text-emerald-800 dark:text-emerald-300"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M8.5 12.2l2.3 2.3 4.7-4.8" />
            </svg>
            <span>
              Your email draft has been opened for{" "}
              <strong>{contactChannels.email}</strong>. Thank you for reaching
              out!
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
