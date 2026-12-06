import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ContactForm from "../../components/forms/ContactForm";
import {
  contactOffices,
  floatingContactContent,
  quickDirectChannels,
  useContactDialogLifecycle,
  type FloatingContactProps,
} from "./data";

type DialogTab = "locations" | "message";

export function ContactMobile({ onNavigate }: FloatingContactProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DialogTab>("locations");
  const [selectedOfficeId, setSelectedOfficeId] = useState(contactOffices[0].id);

  const closeDialog = useCallback(() => setOpen(false), []);
  useContactDialogLifecycle(open, closeDialog);

  const activeOffice =
    contactOffices.find((o) => o.id === selectedOfficeId) ?? contactOffices[0];

  function openFullContactPage() {
    setOpen(false);
    if (onNavigate) onNavigate("contact");
  }

  return (
    <>
      {/* Floating Contact Icon Button */}
      <div className="fixed right-4 bottom-4 z-40">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={floatingContactContent.fabAriaLabel}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="liquid-glass-cta relative grid h-[54px] w-[54px] cursor-pointer place-items-center rounded-full bg-[linear-gradient(135deg,#1D4ED8_0%,#0F766E_100%)] text-white shadow-[0_12px_28px_-6px_rgba(15,118,110,0.55)]"
        >
          <svg
            width="22"
            height="22"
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
            className="absolute top-2.5 right-2.5 h-2.5 w-2.5 rounded-full border-2 border-[#1D4ED8] bg-[#5EEAD4]"
          />
        </button>
      </div>

      {/* Mobile Contact Dialog Sheet */}
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center p-2.5 sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-mob-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDialog}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 28 }}
              transition={{ duration: 0.22 }}
              data-lenis-prevent
              className="relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[16px] border border-[#CBD5E1]/80 bg-[#F8FBFF] shadow-2xl dark:border-slate-700 dark:bg-[#0B1224]"
            >
              <div
                aria-hidden="true"
                className="h-[3px] w-full shrink-0"
                style={{
                  background: "linear-gradient(90deg, #1D4ED8, #0D9488, #38BDF8)",
                }}
              />

              <div className="flex items-center justify-between gap-2 border-b border-[#E1E9F5] bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8] dark:text-sky-300">
                    {floatingContactContent.dialogBadge}
                  </div>
                  <h2
                    id="contact-dialog-mob-title"
                    className="truncate font-display text-[17.5px] font-extrabold text-[#0F172A] dark:text-white"
                  >
                    {floatingContactContent.dialogTitle}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeDialog}
                  aria-label="Close contact dialog"
                  className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[#CBD5E1] bg-white text-[#334155] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <CloseIcon sx={{ fontSize: 18 }} aria-hidden="true" />
                </button>
              </div>

              <div className="flex gap-2 border-b border-[#E1E9F5] bg-white/85 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900/75">
                <button
                  type="button"
                  onClick={() => setActiveTab("locations")}
                  className={`min-h-[34px] flex-1 cursor-pointer rounded-full text-[12.5px] font-bold ${
                    activeTab === "locations"
                      ? "bg-[#1D4ED8] text-white"
                      : "border border-[#CBD5E1] bg-white text-[#334155] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  Locations &amp; Map
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("message")}
                  className={`min-h-[34px] flex-1 cursor-pointer rounded-full text-[12.5px] font-bold ${
                    activeTab === "message"
                      ? "bg-[#1D4ED8] text-white"
                      : "border border-[#CBD5E1] bg-white text-[#334155] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  Send Message
                </button>
              </div>

              <div className="overflow-y-auto p-4">
                {activeTab === "locations" ? (
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {contactOffices.map((office) => {
                        const active = office.id === activeOffice.id;
                        return (
                          <button
                            key={office.id}
                            type="button"
                            onClick={() => setSelectedOfficeId(office.id)}
                            aria-pressed={active}
                            className={`min-h-[32px] cursor-pointer rounded-full px-3 text-[11.5px] font-bold ${
                              active
                                ? "bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] text-white"
                                : "border border-[#CBD5E1] bg-white text-[#334155] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            }`}
                          >
                            {office.code} · {office.country.split(" ")[0]}
                          </button>
                        );
                      })}
                    </div>

                    <div className="overflow-hidden rounded-[8px] border border-[#CBD5E1]/80 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
                      <iframe
                        key={activeOffice.id}
                        title={`AIOM ${activeOffice.country} Map`}
                        src={activeOffice.mapEmbedUrl}
                        className="h-[185px] w-full rounded-[6px] border-0"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>

                    <div
                      className="rounded-[8px] border border-[#CBD5E1]/80 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900/80"
                      style={{
                        borderLeftWidth: "3px",
                        borderLeftColor: activeOffice.accent,
                      }}
                    >
                      <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                        {activeOffice.country} — {activeOffice.role}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-[#334155] dark:text-slate-200">
                        {activeOffice.address}
                      </p>
                      <div className="mt-2 text-[12px] text-[#475569] dark:text-slate-300">
                        {activeOffice.hours}
                      </div>
                      <a
                        href={activeOffice.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-bold text-[#1D4ED8] dark:text-sky-400"
                      >
                        <span>Open in Google Maps ↗</span>
                      </a>
                    </div>

                    <div className="space-y-2">
                      {quickDirectChannels.map((ch) => (
                        <a
                          key={ch.id}
                          href={ch.href}
                          className="flex items-center justify-between rounded-[8px] border border-[#CBD5E1]/75 bg-white px-3.5 py-2.5 text-[12.5px] dark:border-slate-700 dark:bg-slate-900/75"
                        >
                          <span className="font-bold text-[var(--text-muted)]">
                            {ch.label}
                          </span>
                          <span className="font-bold text-[#0F172A] dark:text-white">
                            {ch.value}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-[8px] border border-[#CBD5E1]/80 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/80">
                    <ContactForm idPrefix="home-dialog-mob" compact />
                  </div>
                )}

                <button
                  type="button"
                  onClick={openFullContactPage}
                  className="mt-4 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-4 text-[13.5px] font-semibold text-white"
                >
                  <span>Open {floatingContactContent.fullPageCta}</span>
                  <ArrowForwardIcon sx={{ fontSize: 16 }} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
