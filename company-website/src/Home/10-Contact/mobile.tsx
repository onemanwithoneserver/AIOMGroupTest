import ScrollReveal from "../../components/animations/ScrollReveal";
import ContactForm from "../../components/forms/ContactForm";
import { Icon3D } from "../../components/ui/Icon3D";
import { contactHeader, contactInfoCards, mapEmbed } from "./data";

export function ContactMobile() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F4F8FD] py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="relative mx-auto px-5">
        <ScrollReveal className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1.5 dark:border-slate-700 dark:bg-slate-900">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#1D4ED8] dark:text-blue-400">
              {contactHeader.badge}
            </span>
          </div>

          <h2 className="mb-3 font-display text-[clamp(1.75rem,7vw,2.25rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            {contactHeader.titleLine1}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {contactHeader.titleHighlight}
            </span>
          </h2>

          <p className="text-[14.5px] leading-[1.6] text-[#4B5563] dark:text-[var(--text-muted)]">
            {contactHeader.description}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6">
          <ScrollReveal>
            <div className="liquid-glass relative overflow-hidden rounded-[8px] p-5">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                style={{
                  background: "linear-gradient(90deg, #1D4ED8, #0D9488, #38BDF8)",
                }}
              />
              <ContactForm />
            </div>
          </ScrollReveal>

          <div className="space-y-3">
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
                    <div className="truncate text-[14.5px] font-semibold text-[#111827] dark:text-[var(--text)]">
                      {card.value}
                    </div>
                  </div>
                </>
              );

              return (
                <ScrollReveal key={card.id} delay={0.06 * idx}>
                  {card.href ? (
                    <a
                      href={card.href}
                      className="group liquid-glass relative flex min-h-[44px] items-center gap-3.5 overflow-hidden rounded-[8px] p-4"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="group liquid-glass relative flex min-h-[44px] items-center gap-3.5 overflow-hidden rounded-[8px] p-4">
                      {inner}
                    </div>
                  )}
                </ScrollReveal>
              );
            })}
          </div>

          <ScrollReveal delay={0.18}>
            <div className="liquid-glass overflow-hidden rounded-[8px] p-1.5">
              <div className="overflow-hidden rounded-[4px] border border-[#E1E9F5]/80 dark:border-slate-700/70">
                <iframe
                  title={mapEmbed.title}
                  src={mapEmbed.src}
                  className="h-[200px] w-full border-0"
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
