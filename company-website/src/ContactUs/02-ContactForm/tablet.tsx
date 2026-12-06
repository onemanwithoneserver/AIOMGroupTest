import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import ContactForm from "../../components/forms/ContactForm";
import { Icon3D } from "../../components/ui/Icon3D";
import {
  consultationChecklist,
  contactFormSectionHeader,
  directContactCards,
} from "./data";

export default function ContactFormSectionTablet() {
  return (
    <section
      id="contact-form"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F4F8FD] py-16 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto max-w-[960px] px-7">
        <ScrollReveal className="mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
            <ForumOutlinedIcon
              sx={{ fontSize: 16, color: "#1D4ED8" }}
              aria-hidden="true"
            />
            <span>{contactFormSectionHeader.badge}</span>
          </div>

          <h2 className="mt-4 font-display text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {contactFormSectionHeader.titleLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {contactFormSectionHeader.titleAccent}
            </span>
          </h2>

          <p className="mt-2.5 text-[15px] leading-[1.68] text-[#334155] dark:text-slate-200">
            {contactFormSectionHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="space-y-6">
          <div className="liquid-glass relative overflow-hidden rounded-[8px] p-7">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
              style={{
                background: "linear-gradient(90deg, #1D4ED8, #0D9488, #38BDF8)",
              }}
            />
            <ContactForm idPrefix="contact-page-tab" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {directContactCards.map((card) => {
              const inner = (
                <>
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                    style={{ background: card.accentBar }}
                  />
                  <Icon3D
                    name={card.icon}
                    size={38}
                    bgGradient={card.iconBgGradient}
                    glowColor={card.iconGlowColor}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#475569] dark:text-slate-300">
                      {card.label}
                    </div>
                    <div className="truncate font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                      {card.value}
                    </div>
                    <div className="mt-0.5 text-[12px] text-[#64748B] dark:text-slate-400">
                      {card.helper}
                    </div>
                  </div>
                </>
              );
              return card.href ? (
                <a
                  key={card.id}
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    card.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="liquid-glass relative flex items-center gap-3.5 overflow-hidden rounded-[8px] p-4"
                >
                  {inner}
                </a>
              ) : (
                <div
                  key={card.id}
                  className="liquid-glass relative flex items-center gap-3.5 overflow-hidden rounded-[8px] p-4"
                >
                  {inner}
                </div>
              );
            })}
          </div>

          <div className="rounded-[8px] bg-[linear-gradient(135deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-6 text-white">
            <h3 className="font-display text-[16.5px] font-bold text-[#5EEAD4]">
              {consultationChecklist.title}
            </h3>
            <ul className="mt-3 space-y-2 text-[13.5px] text-[#E2E8F0]">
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
        </div>
      </div>
    </section>
  );
}
