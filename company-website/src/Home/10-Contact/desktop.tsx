import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CloseIcon from "@mui/icons-material/Close";
import ContactForm from "../../components/forms/ContactForm";
import {
  contactOffices,
  floatingContactContent,
  useContactDialogLifecycle,
  type FloatingContactProps,
} from "./data";

export function ContactDesktop(_props: FloatingContactProps) {
  void _props;
  const [open, setOpen] = useState(false);
  const [selectedOfficeId, setSelectedOfficeId] = useState(contactOffices[0].id);

  const closeDialog = useCallback(() => setOpen(false), []);
  useContactDialogLifecycle(open, closeDialog);

  const activeOffice =
    contactOffices.find((o) => o.id === selectedOfficeId) ?? contactOffices[0];

  return (
    <>
      {/* Floating Contact Action Button */}
      <div className="fixed right-6 bottom-6 z-40 flex items-center gap-2.5">
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 380, damping: 24 }}
          aria-label={floatingContactContent.fabAriaLabel}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="group liquid-glass-cta relative flex h-[56px] cursor-pointer items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#1D4ED8_0%,#0F766E_100%)] pr-5 pl-4 text-white shadow-[0_14px_34px_-6px_rgba(15,118,110,0.48)]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full bg-[#38BDF8]/30 opacity-60 blur-md transition-opacity group-hover:opacity-90"
          />
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white/18 backdrop-blur-xs">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <path d="M8 10h8" />
              <path d="M8 14h5" />
            </svg>
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#1D4ED8] bg-[#5EEAD4]"
            />
          </span>
          <span className="relative text-[14px] font-bold tracking-[-0.01em] whitespace-nowrap">
            {floatingContactContent.fabLabel}
          </span>
        </motion.button>
      </div>

      {/* Compact No-Scroll Contact Dialog */}
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeDialog}
              className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              data-lenis-prevent
              className="relative z-10 flex w-full max-w-[980px] flex-col overflow-hidden rounded-[8px] border border-[#CBD5E1]/80 bg-[#F8FBFF] shadow-[0_32px_90px_-16px_rgba(15,23,42,0.45)] dark:border-slate-700/80 dark:bg-[#0B1224]"
            >
              {/* Top Gradient Accent */}
              <div
                aria-hidden="true"
                className="h-[3px] w-full shrink-0"
                style={{
                  background: "linear-gradient(90deg, #1D4ED8, #0D9488, #38BDF8)",
                }}
              />

              {/* Compact Dialog Header */}
              <div className="flex items-center justify-between gap-4 border-b border-[#E1E9F5] bg-white/90 px-6 py-3.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
                <div className="flex items-center gap-3">
                  <h2
                    id="contact-dialog-title"
                    className="font-display text-[20px] font-extrabold tracking-[-0.02em] text-[#0F172A] dark:text-white"
                  >
                    {floatingContactContent.dialogTitle}
                  </h2>
                  <span className="hidden items-center gap-1.5 rounded-full border border-[#CBD5E1]/75 bg-[#F7FAFE] px-3 py-0.5 text-[11px] font-semibold text-[#0F766E] xl:inline-flex dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                    <span>We reply within one business day.</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeDialog}
                  aria-label="Close contact dialog"
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#CBD5E1] bg-white text-[#334155] transition-colors hover:border-[#1D4ED8]/45 hover:text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-white"
                >
                  <CloseIcon sx={{ fontSize: 19 }} aria-hidden="true" />
                </button>
              </div>

              {/* Dialog Body — Compact, Balanced, Zero Scroll */}
              <div className="grid grid-cols-12 items-stretch gap-5 overflow-hidden p-5">
                {/* Left Column: Compact Office Switcher, Map & Summary */}
                <div className="col-span-5 flex flex-col gap-3">
                  <div className="grid grid-cols-4 gap-1.5">
                    {contactOffices.map((office) => {
                      const active = office.id === activeOffice.id;
                      return (
                        <button
                          key={office.id}
                          type="button"
                          onClick={() => setSelectedOfficeId(office.id)}
                          aria-pressed={active}
                          className={`flex min-h-[34px] cursor-pointer items-center justify-center gap-1 rounded-[4px] px-2 text-[11.5px] font-bold transition-all ${
                            active
                              ? "bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] text-white shadow-xs"
                              : "border border-[#CBD5E1]/80 bg-white text-[#334155] hover:border-[#1D4ED8]/40 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                          }`}
                        >
                          <span>{office.code}</span>
                          <span className="truncate">{office.country.split(" ")[0]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Interactive Map */}
                  <div className="overflow-hidden rounded-[8px] border border-[#CBD5E1]/80 bg-white p-1 shadow-2xs dark:border-slate-700 dark:bg-slate-900">
                    <div className="overflow-hidden rounded-[4px]">
                      <iframe
                        key={activeOffice.id}
                        title={`AIOM ${activeOffice.country} Location Map`}
                        src={activeOffice.mapEmbedUrl}
                        className="h-[225px] w-full border-0"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>
                  </div>

                  {/* Compact Office Details Card */}
                  <div
                    className="flex flex-1 flex-col justify-between rounded-[8px] border border-[#CBD5E1]/80 bg-white p-3.5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/80"
                    style={{
                      borderLeftWidth: "3px",
                      borderLeftColor: activeOffice.accent,
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <h3 className="truncate font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                            {activeOffice.country}
                          </h3>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              activeOffice.isExpanding
                                ? "bg-amber-500/12 text-amber-700 dark:text-amber-300"
                                : "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
                            }`}
                          >
                            {activeOffice.status}
                          </span>
                        </div>
                        <a
                          href={activeOffice.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 rounded-full border border-[#CBD5E1] bg-[#F8FBFF] px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8] transition-colors hover:border-[#1D4ED8]/50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
                        >
                          Directions ↗
                        </a>
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.5] text-[#475569] dark:text-slate-300">
                        {activeOffice.address}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#E2E8F0]/70 pt-2 text-[12px] dark:border-slate-800">
                      <span className="truncate text-[#64748B] dark:text-slate-400">
                        {activeOffice.city}
                      </span>
                      {activeOffice.phone && (
                        <a
                          href={`tel:${activeOffice.phone.replace(/\s+/g, "")}`}
                          className="shrink-0 font-bold text-[#1D4ED8] hover:underline dark:text-sky-400"
                        >
                          {activeOffice.phone}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: Compact Quick Message Form */}
                <div className="col-span-7 flex flex-col justify-center rounded-[8px] border border-[#CBD5E1]/80 bg-white p-5 shadow-2xs dark:border-slate-700 dark:bg-slate-900/80">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <h3 className="font-display text-[17px] font-bold text-[#0F172A] dark:text-white">
                      Send a Quick Message
                    </h3>
                  </div>

                  <ContactForm idPrefix="home-dialog" compact />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
