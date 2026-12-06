import { motion } from "motion/react";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import ContactForm from "../../components/forms/ContactForm";
import { Icon3D } from "../../components/ui/Icon3D";
import {
  consultationChecklist,
  contactFormSectionHeader,
  directContactCards,
} from "./data";

export default function ContactFormSectionDesktop() {
  return (
    <section
      id="contact-form"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F4F8FD] py-20 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="mb-10 max-w-[720px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <ForumOutlinedIcon
              sx={{ fontSize: 16, color: "#1D4ED8" }}
              aria-hidden="true"
            />
            <span>{contactFormSectionHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[clamp(32px,3.4vw,44px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {contactFormSectionHeader.titleLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {contactFormSectionHeader.titleAccent}
            </span>
          </h2>

          <p className="mt-3 text-[15.5px] leading-[1.7] text-[#334155] dark:text-slate-200">
            {contactFormSectionHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-12 items-start gap-8">
          <ScrollReveal className="col-span-7">
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="liquid-glass glass-spotlight relative overflow-hidden rounded-[8px] p-9"
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                style={{
                  background: "linear-gradient(90deg, #1D4ED8, #0D9488, #38BDF8)",
                }}
              />
              <ContactForm idPrefix="contact-page" />
            </motion.div>
          </ScrollReveal>

          <div className="col-span-5 flex flex-col gap-4">
            {directContactCards.map((card, idx) => {
              const inner = (
                <>
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity group-hover:opacity-100"
                    style={{ background: card.accentBar }}
                  />
                  <Icon3D
                    name={card.icon}
                    size={42}
                    bgGradient={card.iconBgGradient}
                    glowColor={card.iconGlowColor}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#475569] dark:text-slate-300">
                      {card.label}
                    </div>
                    <div className="truncate font-display text-[16px] font-bold text-[#0F172A] dark:text-white">
                      {card.value}
                    </div>
                    <div className="mt-0.5 text-[12.5px] text-[#64748B] dark:text-slate-400">
                      {card.helper}
                    </div>
                  </div>
                </>
              );

              return (
                <ScrollReveal key={card.id} delay={idx * 0.06}>
                  {card.href ? (
                    <motion.a
                      href={card.href}
                      target={card.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        card.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      whileHover={{ y: -3, scale: 1.008 }}
                      transition={{ type: "spring", stiffness: 320, damping: 24 }}
                      className="group liquid-glass relative flex items-center gap-4 overflow-hidden rounded-[8px] p-5"
                    >
                      {inner}
                    </motion.a>
                  ) : (
                    <div className="group liquid-glass relative flex items-center gap-4 overflow-hidden rounded-[8px] p-5">
                      {inner}
                    </div>
                  )}
                </ScrollReveal>
              );
            })}

            <ScrollReveal delay={0.24}>
              <div className="rounded-[8px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-6 text-white shadow-lg">
                <h3 className="font-display text-[17px] font-bold text-[#5EEAD4]">
                  {consultationChecklist.title}
                </h3>
                <ul className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-[#E2E8F0]">
                  {consultationChecklist.steps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/15 text-[11px] font-bold text-[#5EEAD4]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
