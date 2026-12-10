import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import ContactForm from "../../components/forms/ContactForm";
import { DirectContactCards } from "./DirectContactCards";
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

        <div className="mt-4">
          <DirectContactCards cards={directContactCards} layout="stack" iconSize={36} />
        </div>
      </div>
    </section>
  );
}
