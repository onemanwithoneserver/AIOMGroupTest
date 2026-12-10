import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import ContactForm from "../../components/forms/ContactForm";
import { DirectContactCards } from "./DirectContactCards";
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

        <div className="grid grid-cols-[minmax(0,1fr)_410px] items-start gap-7">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-xl border border-[#E1E9F5] bg-white p-7 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.14)] dark:border-slate-800 dark:bg-slate-900/90">
              <ContactForm idPrefix="contact-page" />
            </div>
          </ScrollReveal>

          <DirectContactCards cards={directContactCards} layout="stack" iconSize={40} />
        </div>
      </div>
    </section>
  );
}
