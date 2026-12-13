import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import ScrollReveal from "../../../components/animations/ScrollReveal";
import { MedisysCertificationCard } from "../shared";
import {
  medisysCertificationsHeader,
  medisysCertificationsList,
} from "./data";

export default function MedisysCertificationsTablet() {
  return (
    <section
      id="medisys-certifications"
      className="relative scroll-mt-[72px] border-b border-[var(--border)] bg-[var(--bg)] py-16"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#0F172A] shadow-xs dark:text-slate-100">
            <VerifiedUserOutlinedIcon
              sx={{ fontSize: 15, color: "#0D9488" }}
              aria-hidden="true"
            />
            <span>{medisysCertificationsHeader.badge}</span>
          </div>

          <h2 className="mt-3.5 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
            {medisysCertificationsHeader.headlineLead}{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              {medisysCertificationsHeader.headlineAccent}
            </span>
          </h2>

          <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#475569] dark:text-slate-300">
            {medisysCertificationsHeader.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {medisysCertificationsHeader.summaryPills.map((pill) => (
              <span
                key={pill}
                className="inline-flex min-h-[32px] items-center rounded-full bg-[var(--surface-solid)] px-3.5 text-[12px] font-bold text-[#0F766E] shadow-xs dark:text-teal-300"
              >
                {pill}
              </span>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-7 grid grid-cols-2 gap-5">
          {medisysCertificationsList.map((cert) => (
            <MedisysCertificationCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
