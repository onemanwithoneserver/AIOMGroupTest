import { motion } from "motion/react";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import ContactForm from "../../components/forms/ContactForm";
import { Icon3D } from "../../components/ui/Icon3D";
import { contactFormSectionHeader, directContactCards } from "./data";

export default function ContactFormSectionDesktop() {
  return (
    <section
      id="contact-form"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F4F8FD] py-14 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="mb-7 max-w-[720px]">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.11em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
            <ForumOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            <span>{contactFormSectionHeader.badge}</span>
          </div>

          <h2 className="mt-3.5 font-display text-[clamp(32px,3.4vw,44px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {contactFormSectionHeader.titleLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {contactFormSectionHeader.titleAccent}
            </span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-7">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-xl border border-[#E1E9F5] bg-white p-7 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.14)] dark:border-slate-800 dark:bg-slate-900/90">
              <ContactForm idPrefix="contact-page" />
            </div>
          </ScrollReveal>

          <div className="flex flex-col items-start gap-3">
            {directContactCards.map((card, idx) => {
              const inner = (
                <>
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-85 transition-opacity group-hover:opacity-100"
                    style={{ background: card.accentBar }}
                  />
                  <Icon3D
                    name={card.icon}
                    size={38}
                    bgGradient={card.iconBgGradient}
                    glowColor={card.iconGlowColor}
                  />
                  <div className="min-w-0">
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#475569] dark:text-slate-300">
                      {card.label}
                    </div>
                    <div className="font-display text-[15.5px] font-bold whitespace-nowrap text-[#0F172A] dark:text-white">
                      {card.value}
                    </div>
                    <div className="mt-0.5 text-[12px] whitespace-nowrap text-[#64748B] dark:text-slate-400">
                      {card.helper}
                    </div>
                  </div>
                </>
              );

              return (
                <ScrollReveal key={card.id} delay={idx * 0.05}>
                  {card.href ? (
                    <motion.a
                      href={card.href}
                      target={card.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        card.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      whileHover={{ y: -2 }}
                      transition={{ type: "spring", stiffness: 340, damping: 24 }}
                      className="group relative flex w-fit max-w-full items-center gap-3.5 overflow-hidden rounded-xl border border-[#E1E9F5] bg-white px-4 py-3.5 shadow-2xs transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900/90"
                    >
                      {inner}
                    </motion.a>
                  ) : (
                    <div className="group relative flex w-fit max-w-full items-center gap-3.5 overflow-hidden rounded-xl border border-[#E1E9F5] bg-white px-4 py-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/90">
                      {inner}
                    </div>
                  )}
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
