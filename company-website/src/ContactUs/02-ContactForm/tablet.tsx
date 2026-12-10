import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import ContactForm from "../../components/forms/ContactForm";
import { DirectContactCards } from "./DirectContactCards";
import { contactFormSectionHeader, directContactCards } from "./data";

export default function ContactFormSectionTablet() {
  return (
    <section
      id="contact-form"
      className="relative overflow-hidden border-t border-[#E1E9F5] bg-[#F4F8FD] py-12 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto max-w-[960px] px-7">
        <ScrollReveal className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/[0.08] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300">
            <ForumOutlinedIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            <span>{contactFormSectionHeader.badge}</span>
          </div>

          <h2 className="mt-3.5 font-display text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {contactFormSectionHeader.titleLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {contactFormSectionHeader.titleAccent}
            </span>
          </h2>
        </ScrollReveal>

        <div className="space-y-5">
          <div className="relative overflow-hidden rounded-xl border border-[#E1E9F5] bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/90">
            <ContactForm idPrefix="contact-page-tab" />
          </div>

          <DirectContactCards cards={directContactCards} layout="grid" iconSize={38} />
        </div>
      </div>
    </section>
  );
}
