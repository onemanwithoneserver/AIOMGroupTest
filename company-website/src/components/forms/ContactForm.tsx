import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import {
  contactFormSchema,
  contactServices,
  type ContactFormValues,
} from "../lib/validation";
import { contactChannels } from "../data/siteData";
import { useAppStore } from "../store/useAppStore";
import { playRobotWaveSound } from "../lib/sound";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

const INPUT_CLASS =
  "min-h-[44px] w-full rounded-[4px] border border-[#CBD5E1]/85 bg-white/80 px-4 py-2.5 text-[14.5px] text-[#111827] backdrop-blur-md outline-none transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-slate-700/80 dark:bg-slate-900/65 dark:text-slate-100 dark:focus:border-teal-400 dark:focus:bg-slate-900 dark:focus:ring-teal-400/20";

interface ContactFormProps {
  idPrefix?: string;
  compact?: boolean;
}

export default function ContactForm({
  idPrefix = "cf",
  compact = false,
}: ContactFormProps) {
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setDropdownOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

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
      `[AIOM Inquiry] ${chosenService} - ${name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company || "N/A"}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nService Interest: ${chosenService}\n\nProject Details:\n${message}`
    );
    window.location.href = `mailto:${contactChannels.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "space-y-3" : "space-y-4"}>
      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
          >
            Full Name
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            placeholder="e.g. John Doe"
            className={INPUT_CLASS}
          />
          <AnimatePresence>
            {errors.name && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {errors.name}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-company`}
            className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
          >
            Company
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            value={values.company}
            onChange={(e) => setValues({ ...values, company: e.target.value })}
            placeholder="e.g. Acme Corp"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
          >
            Email Address
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            placeholder="you@company.com"
            className={INPUT_CLASS}
          />
          <AnimatePresence>
            {errors.email && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
              >
                {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
          >
            Phone Number
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="+60 12-345 6789"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div ref={dropdownRef} className="relative">
        <label
          id={`${idPrefix}-service-label`}
          htmlFor={`${idPrefix}-service-trigger`}
          className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
        >
          Service Interest
        </label>
        <button
          id={`${idPrefix}-service-trigger`}
          type="button"
          role="combobox"
          aria-labelledby={`${idPrefix}-service-label`}
          aria-expanded={dropdownOpen}
          aria-controls={`${idPrefix}-service-listbox`}
          onClick={() => setDropdownOpen((prev) => !prev)}
          className={`${INPUT_CLASS} flex cursor-pointer items-center justify-between text-left`}
        >
          <span
            className={
              values.service === contactServices[0]
                ? "text-[#64748B] dark:text-slate-400"
                : "text-[#111827] dark:text-slate-100"
            }
          >
            {values.service}
          </span>
          <motion.span
            animate={{ rotate: dropdownOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="inline-flex text-[#64748B] dark:text-slate-400"
          >
            <KeyboardArrowDownIcon fontSize="small" />
          </motion.span>
        </button>

        <AnimatePresence>
          {dropdownOpen && (
            <motion.ul
              id={`${idPrefix}-service-listbox`}
              role="listbox"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 4, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass absolute z-30 mt-1 max-h-60 w-full overflow-auto rounded-[8px] p-1.5 shadow-xl"
            >
              {contactServices.map((option) => {
                const selected = values.service === option;
                return (
                  <li
                    key={option}
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      setValues({ ...values, service: option });
                      setDropdownOpen(false);
                    }}
                    className={`flex min-h-[38px] cursor-pointer items-center justify-between rounded-[4px] px-3 py-2 text-[14px] transition-colors ${
                      selected
                        ? "bg-[#1D4ED8]/10 font-semibold text-[#1D4ED8] dark:bg-teal-500/15 dark:text-teal-300"
                        : "text-[#111827] hover:bg-[#1D4ED8]/5 dark:text-slate-200 dark:hover:bg-white/5"
                    }`}
                  >
                    <span>{option}</span>
                    {selected && <CheckIcon fontSize="inherit" />}
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
        >
          Project Details
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={compact ? 3 : 5}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          placeholder="Tell us about your project scale, challenges, or specific requirements..."
          className={`${INPUT_CLASS} ${compact ? "min-h-[84px]" : "min-h-[124px]"} resize-y py-3`}
        />
        <AnimatePresence>
          {errors.message && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
            >
              {errors.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <motion.button
        type="submit"
        whileHover={{ y: -2, scale: 1.005 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        className="group inline-flex min-h-[48px] w-auto min-w-[200px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-8 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(15,118,110,0.28)] transition-shadow hover:shadow-[0_14px_30px_rgba(15,118,110,0.38)]"
      >
        <SendOutlinedIcon
          fontSize="small"
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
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
            className="flex items-start gap-2.5 rounded-[4px] border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs font-medium text-emerald-800 dark:text-emerald-300"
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
