import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import ContactForm from "../../components/forms/ContactForm";
import { Icon3D } from "../../components/ui/Icon3D";
import { contactHeader, contactInfoCards, mapEmbed } from "./data";

export function ContactTablet() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F4F8FD] py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(15, 118, 110, 0.22) 0%, rgba(15, 118, 110, 0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[900px] px-8">
        <ScrollReveal className="mx-auto mb-10 max-w-[640px] text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1.5 dark:border-slate-700 dark:bg-slate-900">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#1D4ED8] dark:text-blue-400">
              {contactHeader.badge}
            </span>
          </div>

          <h2 className="mb-4 font-display text-[clamp(1.9rem,3.5vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {contactHeader.titleLine1}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {contactHeader.titleHighlight}
            </span>
          </h2>

          <p className="text-[15.5px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            {contactHeader.description}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-7">
          <ScrollReveal>
            <div className="liquid-glass relative overflow-hidden rounded-[8px] p-7">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                style={{
                  background: "linear-gradient(90deg, #1D4ED8, #0D9488, #38BDF8)",
                }}
              />
              <ContactForm />
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-3 gap-3.5">
            {contactInfoCards.map((card, idx) => {
              const inner = (
                <>
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80"
                    style={{ background: card.accentBar }}
                  />
                  <Icon3D name={card.icon} size={24} />
                  <div className="min-w-0">
                    <div className="mb-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B7280] dark:text-slate-400">
                      {card.label}
                    </div>
                    <div className="truncate text-[13.5px] font-semibold text-[#111827] dark:text-[var(--text)]">
                      {card.value}
                    </div>
                  </div>
                </>
              );

              return (
                <ScrollReveal key={card.id} delay={0.07 * idx}>
                  {card.href ? (
                    <motion.a
                      href={card.href}
                      whileHover={{ y: -2 }}
                      className="group liquid-glass relative flex min-h-[44px] items-center gap-3 overflow-hidden rounded-[8px] p-4"
                    >
                      {inner}
                    </motion.a>
                  ) : (
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="group liquid-glass relative flex min-h-[44px] items-center gap-3 overflow-hidden rounded-[8px] p-4"
                    >
                      {inner}
                    </motion.div>
                  )}
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal delay={0.2}>
            <div className="liquid-glass overflow-hidden rounded-[8px] p-2">
              <div className="overflow-hidden rounded-[4px] border border-[#E1E9F5]/80 dark:border-slate-700/70">
                <iframe
                  title={mapEmbed.title}
                  src={mapEmbed.src}
                  className="h-[220px] w-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
