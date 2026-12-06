import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import ContactForm from "../../components/forms/ContactForm";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { contactChannels, contactHeader } from "./data";

export function ContactTablet() {
  return (
    <section
      id="contact"
      className="relative py-20 bg-[#F4F8FD] overflow-hidden"
      style={{ borderTop: "1px solid #E1E9F5" }}
    >
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(15, 118, 110, 0.22) 0%, rgba(15, 118, 110, 0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1312px] mx-auto px-[clamp(20px,4.5vw,64px)]">
        <div className="grid grid-cols-1 gap-10 items-start">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E1E9F5] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#1D4ED8]" />
              <span className="text-[13px] font-semibold tracking-[0.06em] uppercase text-[#1D4ED8]">
                {contactHeader.badge}
              </span>
            </div>

            <h2 className="text-[clamp(1.85rem,3.5vw,2.5rem)] font-bold tracking-[-0.02em] text-[#111827] leading-[1.12] mb-4">
              {contactHeader.titleLine1}{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #1D4ED8, #0D9488)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {contactHeader.titleHighlight}
              </span>
            </h2>

            <p className="text-[16px] text-[#4B5563] leading-[1.65] mb-6 max-w-[560px]">
              {contactHeader.description}
            </p>

            <div className="grid grid-cols-3 gap-3.5">
              <a
                href={`mailto:${contactChannels.email}`}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#E1E9F5] hover:border-[#BFD3EE] transition-colors min-h-[44px]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                  <EmailOutlinedIcon fontSize="small" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B7280] mb-0.5">
                    EMAIL SUPPORT
                  </div>
                  <div className="text-[13.5px] font-semibold text-[#111827] truncate">
                    {contactChannels.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${contactChannels.malaysiaPhone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#E1E9F5] hover:border-[#BFD3EE] transition-colors min-h-[44px]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#0F766E] flex items-center justify-center shrink-0">
                  <PhoneOutlinedIcon fontSize="small" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B7280] mb-0.5">
                    DIRECT PHONE
                  </div>
                  <div className="text-[13.5px] font-semibold text-[#111827] truncate">
                    {contactChannels.malaysiaPhone}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#E1E9F5] min-h-[44px]">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
                  <LocationOnOutlinedIcon fontSize="small" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6B7280] mb-0.5">
                    HEADQUARTERS
                  </div>
                  <div className="text-[13.5px] font-semibold text-[#111827] truncate">
                    {contactChannels.headquarters}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="rounded-[24px] bg-white border border-[#E1E9F5] p-7">
              <ContactForm />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
