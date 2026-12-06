import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import ContactForm from "../../components/forms/ContactForm";
import { Icon3D } from "../../components/ui/Icon3D";
import { contactHeader, contactInfoCards, mapEmbed } from "./data";

export function ContactDesktop() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F4F8FD] py-24 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(29, 78, 216, 0.16) 0%, rgba(29, 78, 216, 0) 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-[480px] w-[480px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(15, 118, 110, 0.22) 0%, rgba(15, 118, 110, 0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        <ScrollReveal className="mx-auto mb-14 max-w-[680px] text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1.5 dark:border-slate-700 dark:bg-slate-900">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#1D4ED8] dark:text-blue-400">
              {contactHeader.badge}
            </span>
          </div>

          <h2 className="mb-4 font-display text-[clamp(2.1rem,3.6vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {contactHeader.titleLine1}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {contactHeader.titleHighlight}
            </span>
          </h2>

          <p className="text-[16.5px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            {contactHeader.description}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-12 items-start gap-8">
          <ScrollReveal className="col-span-7">
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="liquid-glass relative overflow-hidden rounded-[8px] p-9"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                style={{
                  background: "linear-gradient(90deg, #1D4ED8, #0D9488, #38BDF8)",
                }}
              />
              <ContactForm />
            </motion.div>
          </ScrollReveal>

          <div className="col-span-5 flex flex-col gap-4">
            {contactInfoCards.map((card, idx) => {
              const inner = (
                <>
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: card.accentBar }}
                  />
                  <Icon3D name={card.icon} size={28} />
                  <div className="min-w-0">
                    <div className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B7280] dark:text-slate-400">
                      {card.label}
                    </div>
                    <div className="truncate text-[15.5px] font-semibold text-[#111827] dark:text-[var(--text)]">
                      {card.value}
                    </div>
                  </div>
                </>
              );

              return (
                <ScrollReveal key={card.id} delay={0.08 * idx}>
                  {card.href ? (
                    <motion.a
                      href={card.href}
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="group liquid-glass relative flex min-h-[44px] items-center gap-4 overflow-hidden rounded-[8px] p-5"
                    >
                      {inner}
                    </motion.a>
                  ) : (
                    <motion.div
                      whileHover={{ y: -3, scale: 1.01 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="group liquid-glass relative flex min-h-[44px] items-center gap-4 overflow-hidden rounded-[8px] p-5"
                    >
                      {inner}
                    </motion.div>
                  )}
                </ScrollReveal>
              );
            })}

            <ScrollReveal delay={0.26}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="liquid-glass overflow-hidden rounded-[8px] p-2"
              >
                <div className="overflow-hidden rounded-[4px] border border-[#E1E9F5]/80 dark:border-slate-700/70">
                  <iframe
                    title={mapEmbed.title}
                    src={mapEmbed.src}
                    className="h-[224px] w-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
