import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import CheckIcon from "@mui/icons-material/Check";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ReplayIcon from "@mui/icons-material/Replay";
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
type SendStage = "idle" | "charging" | "blasting" | "sent";

const BLAST_PARTICLES = [
  { x: -34, y: -28, color: "#38BDF8", size: 6 },
  { x: 18, y: -40, color: "#5EEAD4", size: 7 },
  { x: 46, y: -22, color: "#60A5FA", size: 5 },
  { x: 52, y: 10, color: "#2DD4BF", size: 6 },
  { x: 26, y: 34, color: "#818CF8", size: 5 },
  { x: -16, y: 32, color: "#38BDF8", size: 6 },
  { x: -42, y: 12, color: "#34D399", size: 5 },
  { x: -6, y: -44, color: "#A78BFA", size: 5 },
  { x: 38, y: -38, color: "#FDE047", size: 4 },
  { x: -28, y: -12, color: "#5EEAD4", size: 4 },
];

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: contactServices[0],
  message: "",
};

interface ContactFormProps {
  idPrefix?: string;
  compact?: boolean;
}

export default function ContactForm({
  idPrefix = "cf",
  compact = false,
}: ContactFormProps) {
  const soundEnabled = useAppStore((s) => s.soundEnabled);
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sendStage, setSendStage] = useState<SendStage>("idle");
  const [sentSummary, setSentSummary] = useState<{
    name: string;
    service: string;
  } | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const inputClass = compact
    ? "min-h-[38px] w-full rounded-[4px] border border-[#CBD5E1]/85 bg-white/85 px-3 py-1.5 text-[13.5px] text-[#111827] backdrop-blur-md outline-none transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-slate-700/80 dark:bg-slate-900/65 dark:text-slate-100 dark:focus:border-teal-400 dark:focus:bg-slate-900 dark:focus:ring-teal-400/20"
    : "min-h-[44px] w-full rounded-[4px] border border-[#CBD5E1]/85 bg-white/80 px-4 py-2.5 text-[14.5px] text-[#111827] backdrop-blur-md outline-none transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:bg-white focus:ring-2 focus:ring-[#1D4ED8]/15 dark:border-slate-700/80 dark:bg-slate-900/65 dark:text-slate-100 dark:focus:border-teal-400 dark:focus:bg-slate-900 dark:focus:ring-teal-400/20";

  const labelClass = compact
    ? "mb-1 block text-[12px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]"
    : "mb-1.5 block text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text-secondary)]";

  function clearTimers() {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }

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
      clearTimers();
    };
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendStage !== "idle") return;

    const parsed = contactFormSchema.safeParse(values);

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues | undefined;
        if (key && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setDropdownOpen(false);

    const { name, company, email, phone, service, message } = parsed.data;
    const chosenService =
      service === "Select a specific service" ? "General Inquiry" : service;
    setSentSummary({ name, service: chosenService });

    // Phase 1: Slow charge buildup (0ms -> 580ms)
    setSendStage("charging");

    // Phase 2: High-velocity blast-off with radial shockwave + sparks (580ms -> 1180ms)
    const blastTimer = window.setTimeout(() => {
      setSendStage("blasting");
      playRobotWaveSound(soundEnabled);
    }, 580);

    // Phase 3: Transition smoothly to "Message Sent" confirmation card
    const sentTimer = window.setTimeout(() => {
      setSendStage("sent");

      const subject = encodeURIComponent(
        `[AIOM Inquiry] ${chosenService} - ${name}`
      );
      const body = encodeURIComponent(
        `Name: ${name}\nCompany: ${company || "N/A"}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nService Interest: ${chosenService}\n\nProject Details:\n${message}`
      );
      window.location.href = `mailto:${contactChannels.email}?subject=${subject}&body=${body}`;
    }, 1180);

    timersRef.current = [blastTimer, sentTimer];
  }

  function handleReset() {
    clearTimers();
    setValues(INITIAL_VALUES);
    setErrors({});
    setSentSummary(null);
    setSendStage("idle");
  }

  const isLaunching = sendStage === "charging" || sendStage === "blasting";

  return (
    <AnimatePresence mode="wait">
      {sendStage === "sent" ? (
        <motion.div
          key="sent-card"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: -8 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className={`relative flex flex-col items-center justify-center overflow-hidden rounded-[8px] border border-emerald-500/25 bg-[linear-gradient(155deg,rgba(240,253,250,0.92)_0%,rgba(239,246,255,0.88)_100%)] text-center shadow-[0_18px_42px_-16px_rgba(13,148,136,0.28)] dark:border-teal-400/25 dark:bg-[linear-gradient(155deg,rgba(13,34,54,0.85)_0%,rgba(11,22,42,0.92)_100%)] ${
            compact ? "min-h-[340px] px-6 py-7" : "min-h-[380px] px-8 py-10"
          }`}
        >
          {/* Top celebratory gradient rim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
            style={{
              background: "linear-gradient(90deg, #1D4ED8, #0D9488, #34D399)",
            }}
          />

          {/* Celebratory radial burst particles */}
          <div className="relative mb-5 flex items-center justify-center">
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.4, opacity: 0.85 }}
              animate={{ scale: 2.35, opacity: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute h-16 w-16 rounded-full border-2 border-[#2DD4BF]"
            />
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.5, opacity: 0.65 }}
              animate={{ scale: 2.9, opacity: 0 }}
              transition={{ duration: 1.05, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute h-16 w-16 rounded-full border border-[#38BDF8]"
            />

            {BLAST_PARTICLES.map((p, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{
                  x: p.x * 1.4,
                  y: p.y * 1.4,
                  scale: [0, 1.2, 0],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 0.85,
                  delay: 0.04 + idx * 0.015,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="pointer-events-none absolute rounded-full"
                style={{
                  width: p.size,
                  height: p.size,
                  backgroundColor: p.color,
                  boxShadow: `0 0 10px ${p.color}`,
                }}
              />
            ))}

            {/* 3D Glass Emerald Sent Badge */}
            <motion.div
              initial={{ scale: 0.5, rotate: -18 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 18 }}
              className="relative grid h-16 w-16 place-items-center rounded-full bg-[linear-gradient(140deg,#5EEAD4_0%,#0D9488_52%,#1D4ED8_100%)] text-white shadow-[0_14px_30px_-6px_rgba(13,148,136,0.55),inset_0_2px_2px_rgba(255,255,255,0.6)]"
            >
              <CheckIcon sx={{ fontSize: 32 }} aria-hidden="true" />
            </motion.div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F766E] dark:text-[#5EEAD4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            <span>Sent</span>
          </span>

          <h4 className="mt-2.5 font-display text-[22px] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white">
            Message Sent!
          </h4>

          <p className="mt-1.5 max-w-[360px] text-[13.5px] leading-[1.6] text-[#475569] dark:text-slate-300">
            Thank you{sentSummary?.name ? `, ${sentSummary.name}` : ""}. Your
            inquiry has been dispatched to{" "}
            <strong className="font-semibold text-[#0F172A] dark:text-white">
              {contactChannels.email}
            </strong>
            .
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11.5px] font-semibold">
            {sentSummary?.service && (
              <span className="rounded-full border border-[#CBD5E1]/80 bg-white/85 px-3 py-1 text-[#1E3A8A] dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-300">
                {sentSummary.service}
              </span>
            )}
            <span className="rounded-full border border-emerald-500/25 bg-white/85 px-3 py-1 text-[#0F766E] dark:border-teal-500/30 dark:bg-slate-800/80 dark:text-teal-300">
              Response within 24h
            </span>
          </div>

          <div className="mt-6 flex w-full justify-end">
            <motion.button
              type="button"
              onClick={handleReset}
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 text-[12.5px] font-semibold text-[#0F172A] shadow-2xs transition-colors hover:border-[#1D4ED8]/45 hover:text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-teal-400/50"
            >
              <ReplayIcon sx={{ fontSize: 15 }} aria-hidden="true" />
              <span>Send Another</span>
            </motion.button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="contact-form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.96, y: -10 }}
          transition={{ duration: 0.24 }}
          onSubmit={handleSubmit}
          noValidate
          className={compact ? "space-y-2.5" : "space-y-4"}
        >
          <div
            className={
              compact
                ? "grid gap-2.5 sm:grid-cols-2"
                : "grid gap-4 sm:grid-cols-2"
            }
          >
            <div>
              <label htmlFor={`${idPrefix}-name`} className={labelClass}>
                Full Name
              </label>
              <input
                id={`${idPrefix}-name`}
                type="text"
                disabled={isLaunching}
                value={values.name}
                onChange={(e) => setValues({ ...values, name: e.target.value })}
                aria-invalid={Boolean(errors.name)}
                placeholder="e.g. John Doe"
                className={inputClass}
              />
              <AnimatePresence>
                {errors.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    className="mt-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.name}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label htmlFor={`${idPrefix}-company`} className={labelClass}>
                Company
              </label>
              <input
                id={`${idPrefix}-company`}
                type="text"
                disabled={isLaunching}
                value={values.company}
                onChange={(e) =>
                  setValues({ ...values, company: e.target.value })
                }
                placeholder="e.g. Acme Corp"
                className={inputClass}
              />
            </div>
          </div>

          <div
            className={
              compact
                ? "grid gap-2.5 sm:grid-cols-2"
                : "grid gap-4 sm:grid-cols-2"
            }
          >
            <div>
              <label htmlFor={`${idPrefix}-email`} className={labelClass}>
                Email Address
              </label>
              <input
                id={`${idPrefix}-email`}
                type="email"
                disabled={isLaunching}
                value={values.email}
                onChange={(e) =>
                  setValues({ ...values, email: e.target.value })
                }
                aria-invalid={Boolean(errors.email)}
                placeholder="you@company.com"
                className={inputClass}
              />
              <AnimatePresence>
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    className="mt-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label htmlFor={`${idPrefix}-phone`} className={labelClass}>
                Phone Number
              </label>
              <input
                id={`${idPrefix}-phone`}
                type="tel"
                disabled={isLaunching}
                value={values.phone}
                onChange={(e) =>
                  setValues({ ...values, phone: e.target.value })
                }
                placeholder="+60 12-345 6789"
                className={inputClass}
              />
            </div>
          </div>

          <div ref={dropdownRef} className="relative">
            <label
              id={`${idPrefix}-service-label`}
              htmlFor={`${idPrefix}-service-trigger`}
              className={labelClass}
            >
              Service Interest
            </label>
            <button
              id={`${idPrefix}-service-trigger`}
              type="button"
              disabled={isLaunching}
              role="combobox"
              aria-labelledby={`${idPrefix}-service-label`}
              aria-expanded={dropdownOpen}
              aria-controls={`${idPrefix}-service-listbox`}
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`${inputClass} flex cursor-pointer items-center justify-between text-left`}
            >
              <span
                className={
                  values.service === contactServices[0]
                    ? "truncate text-[#64748B] dark:text-slate-400"
                    : "truncate text-[#111827] dark:text-slate-100"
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
                  className="liquid-glass absolute z-30 mt-1 max-h-48 w-full overflow-auto rounded-[8px] p-1.5 shadow-xl"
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
                        className={`flex min-h-[34px] cursor-pointer items-center justify-between rounded-[4px] px-3 py-1.5 text-[13px] transition-colors ${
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
            <label htmlFor={`${idPrefix}-message`} className={labelClass}>
              Project Details
            </label>
            <textarea
              id={`${idPrefix}-message`}
              rows={compact ? 2 : 5}
              disabled={isLaunching}
              value={values.message}
              onChange={(e) =>
                setValues({ ...values, message: e.target.value })
              }
              aria-invalid={Boolean(errors.message)}
              placeholder="Tell us about your project scope or goals..."
              className={`${inputClass} ${
                compact ? "min-h-[68px] resize-none py-2" : "min-h-[124px] resize-y py-3"
              }`}
            />
            <AnimatePresence>
              {errors.message && (
                <motion.p
                  initial={{ opacity: 0, y: -3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  className="mt-0.5 text-[11px] font-medium text-rose-600 dark:text-rose-400"
                >
                  {errors.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Right-aligned Send Message CTA with slow-to-blast animation */}
          <div className="flex justify-end pt-1">
            <div className="relative inline-flex items-center justify-center">
              {/* Blast shockwave ring + radial energy particles */}
              {sendStage === "blasting" && (
                <>
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.7, opacity: 0.9 }}
                    animate={{ scale: 2.35, opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#38BDF8]"
                  />
                  {BLAST_PARTICLES.map((p, idx) => (
                    <motion.span
                      key={idx}
                      aria-hidden="true"
                      initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                      animate={{
                        x: p.x * 1.45,
                        y: p.y * 1.35,
                        scale: [0.6, 1.3, 0],
                        opacity: [1, 1, 0],
                      }}
                      transition={{
                        duration: 0.55,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="pointer-events-none absolute rounded-full"
                      style={{
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        boxShadow: `0 0 12px ${p.color}`,
                      }}
                    />
                  ))}
                </>
              )}

              <motion.button
                type="submit"
                disabled={isLaunching}
                whileHover={isLaunching ? undefined : { y: -2, scale: 1.02 }}
                whileTap={isLaunching ? undefined : { scale: 0.98 }}
                animate={
                  sendStage === "charging"
                    ? { scale: [1, 0.97, 1.015] }
                    : sendStage === "blasting"
                      ? { scale: [1.02, 1.09, 0.98] }
                      : { scale: 1 }
                }
                transition={{
                  duration: sendStage === "charging" ? 0.56 : 0.45,
                  ease: sendStage === "charging" ? "easeIn" : [0.22, 1, 0.36, 1],
                }}
                className={`group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] font-semibold text-white shadow-[0_10px_24px_rgba(15,118,110,0.3)] transition-shadow hover:shadow-[0_14px_30px_rgba(15,118,110,0.42)] disabled:cursor-default ${
                  compact
                    ? "min-h-[42px] min-w-[172px] px-6 text-[14px]"
                    : "min-h-[48px] min-w-[200px] px-8 text-[15px]"
                }`}
              >
                {/* Slow charging energy sweep inside button */}
                {isLaunching && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0, opacity: 0.55 }}
                    animate={{
                      scaleX: 1,
                      opacity: sendStage === "blasting" ? 1 : 0.85,
                    }}
                    transition={{
                      duration: 0.56,
                      ease: [0.55, 0.05, 0.9, 0.25],
                    }}
                    style={{ transformOrigin: "left center" }}
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(56,189,248,0.28)_0%,rgba(45,212,191,0.55)_70%,rgba(255,255,255,0.6)_100%)]"
                  />
                )}

                {/* Paper-plane icon: slow pull-back charge -> explosive blast-off */}
                <motion.span
                  aria-hidden="true"
                  className="relative z-10 inline-flex items-center justify-center"
                  animate={
                    sendStage === "charging"
                      ? { x: -6, y: 2, rotate: -16, scale: 0.9 }
                      : sendStage === "blasting"
                        ? { x: 84, y: -46, rotate: 18, scale: 1.35, opacity: 0 }
                        : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
                  }
                  transition={
                    sendStage === "charging"
                      ? { duration: 0.55, ease: [0.42, 0, 0.8, 0.5] }
                      : sendStage === "blasting"
                        ? { duration: 0.45, ease: [0.7, 0, 1, 1] }
                        : { type: "spring", stiffness: 360, damping: 24 }
                  }
                >
                  <SendOutlinedIcon
                    fontSize="small"
                    className={
                      sendStage === "idle"
                        ? "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        : ""
                    }
                  />
                </motion.span>

                <span className="relative z-10">
                  {sendStage === "charging"
                    ? "Sending..."
                    : sendStage === "blasting"
                      ? "Sent!"
                      : "Send Message"}
                </span>
              </motion.button>
            </div>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
