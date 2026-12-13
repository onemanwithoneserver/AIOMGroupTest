import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ScrollReveal from "../../../components/animations/ScrollReveal";
import { MedisysCertificationCard } from "../shared";
import {
  medisysCertificationsHeader,
  medisysCertificationsList,
} from "./data";

export default function MedisysCertificationsDesktop() {
  return (
    <section
      id="medisys-certifications"
      className="relative scroll-mt-[68px] border-b border-[var(--border)] bg-[var(--bg)] py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-[#0D9488]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <ScrollReveal className="flex items-end justify-between gap-10">
          <div className="max-w-[680px]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-solid)] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] shadow-xs dark:text-slate-100">
              <VerifiedUserOutlinedIcon
                sx={{ fontSize: 16, color: "#0D9488" }}
                aria-hidden="true"
              />
              <span>{medisysCertificationsHeader.badge}</span>
            </div>

            <h2 className="mt-4 font-display text-[clamp(30px,3vw,42px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {medisysCertificationsHeader.headlineLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
                {medisysCertificationsHeader.headlineAccent}
              </span>
            </h2>

            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#475569] dark:text-slate-300">
              {medisysCertificationsHeader.subtitle}
            </p>
          </div>

          <div className="flex max-w-[420px] flex-wrap justify-end gap-2">
            {medisysCertificationsHeader.summaryPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex min-h-[34px] items-center rounded-full bg-[var(--surface-solid)] px-3.5 text-[12.5px] font-bold text-[#0F766E] shadow-xs dark:text-teal-300"
              >
                {pill}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-2 gap-6">
          {medisysCertificationsList.map((cert, idx) => (
            <ScrollReveal key={cert.id} delay={idx * 0.06}>
              <MedisysCertificationCard cert={cert} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
