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

export function ContactTablet({ onNavigate }: FloatingContactProps) {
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
      {/* Floating Contact Action Button */}
      <div className="fixed right-5 bottom-5 z-40">
        <motion.button
          type="button"
          onClick={() => setOpen(true)}
          whileTap={{ scale: 0.96 }}
          aria-label={floatingContactContent.fabAriaLabel}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="liquid-glass-cta flex h-[54px] cursor-pointer items-center gap-2 rounded-full bg-[linear-gradient(135deg,#1D4ED8_0%,#0F766E_100%)] pr-4.5 pl-3.5 text-white shadow-[0_12px_30px_-6px_rgba(15,118,110,0.48)]"
        >
          <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white/18">
            <svg
              width="18"
              height="18"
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
          </span>
          <span className="text-[13.5px] font-bold">
            {floatingContactContent.fabLabel}
          </span>
        </motion.button>
      </div>

      {/* Contact Dialog Popup */}
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-dialog-tab-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDialog}
              className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              data-lenis-prevent
              className="relative z-10 flex max-h-[88vh] w-full max-w-[700px] flex-col overflow-hidden rounded-[14px] border border-[#CBD5E1]/80 bg-[#F8FBFF] shadow-2xl dark:border-slate-700 dark:bg-[#0B1224]"
            >
              <div
                aria-hidden="true"
                className="h-[3px] w-full shrink-0"
                style={{
                  background: "linear-gradient(90deg, #1D4ED8, #0D9488, #38BDF8)",
                }}
              />

              {/* Header */}
              <div className="flex items-center justify-between gap-3 border-b border-[#E1E9F5] bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
                <div>
                  <div className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8] dark:text-sky-300">
                    {floatingContactContent.dialogBadge}
                  </div>
                  <h2
                    id="contact-dialog-tab-title"
                    className="font-display text-[20px] font-extrabold text-[#0F172A] dark:text-white"
                  >
                    {floatingContactContent.dialogTitle}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={openFullContactPage}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-3.5 text-[12.5px] font-semibold text-white"
                  >
                    <span>{floatingContactContent.fullPageCta}</span>
                    <ArrowForwardIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={closeDialog}
                    aria-label="Close contact dialog"
                    className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[#CBD5E1] bg-white text-[#334155] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <CloseIcon sx={{ fontSize: 18 }} aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Tab Bar */}
              <div className="flex gap-2 border-b border-[#E1E9F5] bg-white/80 px-6 py-3 dark:border-slate-800 dark:bg-slate-900/70">
                <button
                  type="button"
                  onClick={() => setActiveTab("locations")}
                  className={`min-h-[36px] flex-1 cursor-pointer rounded-full text-[13px] font-bold transition-all ${
                    activeTab === "locations"
                      ? "bg-[#1D4ED8] text-white shadow-xs"
                      : "border border-[#CBD5E1] bg-white text-[#334155] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  Locations &amp; Detailed Map
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("message")}
                  className={`min-h-[36px] flex-1 cursor-pointer rounded-full text-[13px] font-bold transition-all ${
                    activeTab === "message"
                      ? "bg-[#1D4ED8] text-white shadow-xs"
                      : "border border-[#CBD5E1] bg-white text-[#334155] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }`}
                >
                  Send a Message
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto p-6">
                {activeTab === "locations" ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-4 gap-2">
                      {contactOffices.map((office) => {
                        const active = office.id === activeOffice.id;
                        return (
                          <button
                            key={office.id}
                            type="button"
                            onClick={() => setSelectedOfficeId(office.id)}
                            aria-pressed={active}
                            className={`min-h-[36px] cursor-pointer rounded-[8px] px-2 text-[12px] font-bold ${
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

                    <div className="overflow-hidden rounded-[10px] border border-[#CBD5E1]/80 bg-white p-1.5 dark:border-slate-700 dark:bg-slate-900">
                      <iframe
                        key={activeOffice.id}
                        title={`AIOM ${activeOffice.country} Map`}
                        src={activeOffice.mapEmbedUrl}
                        className="h-[220px] w-full rounded-[6px] border-0"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      />
                    </div>

                    <div
                      className="rounded-[10px] border border-[#CBD5E1]/80 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/80"
                      style={{
                        borderLeftWidth: "4px",
                        borderLeftColor: activeOffice.accent,
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-[16.5px] font-bold text-[#0F172A] dark:text-white">
                            {activeOffice.country} — {activeOffice.role}
                          </h3>
                          <p className="mt-1 text-[13px] leading-relaxed text-[#334155] dark:text-slate-200">
                            {activeOffice.address}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-3 text-[12px] text-[#475569] dark:text-slate-300">
                            <span>{activeOffice.hours}</span>
                            {activeOffice.phone && (
                              <a
                                href={`tel:${activeOffice.phone.replace(/\s+/g, "")}`}
                                className="font-bold text-[#1D4ED8] dark:text-sky-400"
                              >
                                {activeOffice.phone}
                              </a>
                            )}
                          </div>
                        </div>

                        <a
                          href={activeOffice.directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 rounded-full border border-[#CBD5E1] bg-[#F8FBFF] px-3 py-1.5 text-[12px] font-bold text-[#1D4ED8] dark:border-slate-700 dark:bg-slate-800 dark:text-sky-300"
                        >
                          Directions ↗
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2.5">
                      {quickDirectChannels.map((ch) => (
                        <a
                          key={ch.id}
                          href={ch.href}
                          className="rounded-[8px] border border-[#CBD5E1]/75 bg-white p-3 dark:border-slate-700 dark:bg-slate-900/75"
                        >
                          <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                            {ch.label}
                          </div>
                          <div className="mt-0.5 truncate text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                            {ch.value}
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-[10px] border border-[#CBD5E1]/80 bg-white p-5 dark:border-slate-700 dark:bg-slate-900/80">
                    <p className="mb-3 text-[12.5px] text-[#475569] dark:text-slate-300">
                      {floatingContactContent.responseSla}
                    </p>
                    <ContactForm idPrefix="home-dialog-tab" compact />
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
