import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SendIcon from "@mui/icons-material/Send";
import {
  contactFormSchema,
  contactServices,
  type ContactFormValues,
} from "../../lib/validation";
import { contactChannels } from "../../data/siteData";
import { useAppStore } from "../../store/useAppStore";
import { playRobotWaveSound } from "../../lib/sound";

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
    const subject = encodeURIComponent(`[AIOM Inquiry] ${service} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company || "N/A"}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nService Interest: ${service}\n\nProject Details:\n${message}`
    );
    window.location.href = `mailto:${contactChannels.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-name"
            className="mb-1.5 block text-sm font-semibold text-[var(--text-secondary)]"
          >
            Full Name *
          </label>
          <input
            id="cf-name"
            type="text"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            placeholder="e.g. John Doe"
            className="w-full rounded-xl border border-[var(--border-hover)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all focus:border-[#2563eb] focus:bg-[var(--surface)] focus:ring-3 focus:ring-blue-600/15"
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
            className="mb-1.5 block text-sm font-semibold text-[var(--text-secondary)]"
          >
            Company
          </label>
          <input
            id="cf-company"
            type="text"
            value={values.company}
            onChange={(e) => setValues({ ...values, company: e.target.value })}
            placeholder="e.g. Acme Corp"
            className="w-full rounded-xl border border-[var(--border-hover)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all focus:border-[#2563eb] focus:bg-[var(--surface)] focus:ring-3 focus:ring-blue-600/15"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-email"
            className="mb-1.5 block text-sm font-semibold text-[var(--text-secondary)]"
          >
            Email Address *
          </label>
          <input
            id="cf-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[var(--border-hover)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all focus:border-[#2563eb] focus:bg-[var(--surface)] focus:ring-3 focus:ring-blue-600/15"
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
            className="mb-1.5 block text-sm font-semibold text-[var(--text-secondary)]"
          >
            Phone Number
          </label>
          <input
            id="cf-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="+60 11-2662 5411"
            className="w-full rounded-xl border border-[var(--border-hover)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all focus:border-[#2563eb] focus:bg-[var(--surface)] focus:ring-3 focus:ring-blue-600/15"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="cf-service"
          className="mb-1.5 block text-sm font-semibold text-[var(--text-secondary)]"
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
          className="w-full rounded-xl border border-[var(--border-hover)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all focus:border-[#2563eb] focus:bg-[var(--surface)] focus:ring-3 focus:ring-blue-600/15"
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
          className="mb-1.5 block text-sm font-semibold text-[var(--text-secondary)]"
        >
          Project Details *
        </label>
        <textarea
          id="cf-message"
          rows={5}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          placeholder="Tell us about your project scale, challenges, or specific requirements..."
          className="w-full resize-y rounded-xl border border-[var(--border-hover)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text)] outline-none transition-all focus:border-[#2563eb] focus:bg-[var(--surface)] focus:ring-3 focus:ring-blue-600/15"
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
        whileTap={{ scale: 0.98 }}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[linear-gradient(135deg,#2563eb_0%,#7c3aed_100%)] px-6 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-shadow hover:shadow-[var(--shadow-lg)]"
      >
        <SendIcon sx={{ fontSize: 17 }} aria-hidden="true" />
        <span>Send Message</span>
      </motion.button>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="polite"
            className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-[var(--emerald-soft)] p-3.5 text-xs font-medium text-emerald-800 dark:text-emerald-300"
          >
            <CheckCircleIcon
              sx={{ fontSize: 18, mt: "1px" }}
              aria-hidden="true"
            />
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
