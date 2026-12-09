import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import ContactForm from "../../components/forms/ContactForm";
import { Icon3D } from "../../components/ui/Icon3D";
import { contactFormSectionHeader, directContactCards } from "./data";

export default function ContactFormSectionMobile() {
  return (
    <section
      id="contact-form"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F4F8FD] py-10 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto w-full px-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
          <ForumOutlinedIcon sx={{ fontSize: 14 }} aria-hidden="true" />
          <span>{contactFormSectionHeader.badge}</span>
        </div>

        <h2 className="mt-3 font-display text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {contactFormSectionHeader.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {contactFormSectionHeader.titleAccent}
          </span>
        </h2>

        <div className="relative mt-5 overflow-hidden rounded-xl border border-[#E1E9F5] bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
          <ContactForm idPrefix="contact-page-mob" />
        </div>

        <div className="mt-4 flex flex-col items-start gap-2.5">
          {directContactCards.map((card) => {
            const inner = (
              <>
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  style={{ background: card.accentBar }}
                />
                <Icon3D
                  name={card.icon}
                  size={34}
                  bgGradient={card.iconBgGradient}
                  glowColor={card.iconGlowColor}
                />
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#475569] dark:text-slate-300">
                    {card.label}
                  </div>
                  <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                    {card.value}
                  </div>
                  <div className="text-[11.5px] text-[#64748B] dark:text-slate-400">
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
                className="relative flex w-fit max-w-full items-center gap-3 overflow-hidden rounded-xl border border-[#E1E9F5] bg-white px-3.5 py-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900/90"
              >
                {inner}
              </a>
            ) : (
              <div
                key={card.id}
                className="relative flex w-fit max-w-full items-center gap-3 overflow-hidden rounded-xl border border-[#E1E9F5] bg-white px-3.5 py-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900/90"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
