import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { MedisysCertificationCard } from "../shared";
import {
  medisysCertificationsHeader,
  medisysCertificationsList,
} from "./data";

export default function MedisysCertificationsMobile() {
  return (
    <section
      id="medisys-certifications"
      className="relative scroll-mt-[68px] border-b border-[var(--border)] bg-[var(--bg)] py-12"
    >
      <div className="mx-auto w-full px-5">
        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-solid)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.09em] text-[#0F172A] shadow-xs dark:text-slate-100">
          <VerifiedUserOutlinedIcon
            sx={{ fontSize: 15, color: "#0D9488" }}
            aria-hidden="true"
          />
          <span>{medisysCertificationsHeader.badge}</span>
        </div>

        <h2 className="mt-3 font-display text-[26px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {medisysCertificationsHeader.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {medisysCertificationsHeader.headlineAccent}
          </span>
        </h2>

        <p className="mt-2.5 text-[14px] leading-[1.6] text-[#475569] dark:text-slate-300">
          {medisysCertificationsHeader.subtitle}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {medisysCertificationsHeader.summaryPills.map((pill) => (
            <span
              key={pill}
              className="inline-flex min-h-[28px] items-center rounded-full bg-[var(--surface-solid)] px-3 text-[11.5px] font-bold text-[#0F766E] shadow-xs dark:text-teal-300"
            >
              {pill}
            </span>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          {medisysCertificationsList.map((cert) => (
            <MedisysCertificationCard key={cert.id} cert={cert} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
