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
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
          <VerifiedUserOutlinedIcon
            sx={{ fontSize: 14, color: "#0F766E" }}
            aria-hidden="true"
          />
          <span>{medisysCertificationsHeader.badge}</span>
        </div>

        <h2 className="mt-2.5 font-display text-[25px] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {medisysCertificationsHeader.headlineLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {medisysCertificationsHeader.headlineAccent}
          </span>
        </h2>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {medisysCertificationsHeader.summaryPills.map((pill) => (
            <span
              key={pill.label}
              className="inline-flex min-h-[28px] items-center gap-1.5 rounded-full bg-[var(--surface-solid)] px-3 text-[11px] font-bold text-[#0F172A] shadow-xs ring-1 ring-slate-200/70 dark:text-slate-100 dark:ring-slate-800"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: pill.accent }}
              />
              {pill.label}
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
