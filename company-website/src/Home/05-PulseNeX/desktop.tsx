import { motion } from "motion/react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import VideocamOutlinedIcon from "@mui/icons-material/VideocamOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import MedicationOutlinedIcon from "@mui/icons-material/MedicationOutlined";
import BiotechOutlinedIcon from "@mui/icons-material/BiotechOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import ShowChartOutlinedIcon from "@mui/icons-material/ShowChartOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  pulsenexData,
  type PulseNeXEcosystemApp,
  type PulseNeXModuleItem,
} from "./data";

function ModuleIcon({
  icon,
  color,
}: {
  icon: PulseNeXModuleItem["icon"];
  color: string;
}) {
  const sx = { fontSize: 20, color };
  switch (icon) {
    case "hospital":
      return <LocalHospitalOutlinedIcon sx={sx} aria-hidden="true" />;
    case "ehr":
      return <DescriptionOutlinedIcon sx={sx} aria-hidden="true" />;
    case "video":
      return <VideocamOutlinedIcon sx={sx} aria-hidden="true" />;
    case "ai":
      return <PsychologyOutlinedIcon sx={sx} aria-hidden="true" />;
    case "pharmacy":
      return <MedicationOutlinedIcon sx={sx} aria-hidden="true" />;
    case "lims":
      return <BiotechOutlinedIcon sx={sx} aria-hidden="true" />;
  }
}

function AppCardIcon({ icon }: { icon: PulseNeXEcosystemApp["icon"] }) {
  const sx = { fontSize: 26, color: "#FFFFFF" };
  switch (icon) {
    case "clinic":
      return <LocalHospitalOutlinedIcon sx={sx} aria-hidden="true" />;
    case "doc":
      return <DescriptionOutlinedIcon sx={sx} aria-hidden="true" />;
    case "network":
      return <HubOutlinedIcon sx={sx} aria-hidden="true" />;
    case "lock":
      return <LockOutlinedIcon sx={sx} aria-hidden="true" />;
    case "chart":
      return <ShowChartOutlinedIcon sx={sx} aria-hidden="true" />;
  }
}

export default function PulseNeXDesktop() {
  return (
    <section
      id="pulseneX"
      className="pulseneX-premium relative overflow-hidden bg-[#020617] py-24 text-[#f8fafc]"
    >
      <span id="pulsenex" className="pointer-events-none absolute -top-24 left-0" aria-hidden="true" />
      <span id="products" className="pointer-events-none absolute -top-24 left-0" aria-hidden="true" />

      <div
        className="pointer-events-none absolute -top-[200px] -left-[200px] h-[800px] w-[800px] rounded-full bg-[#2563EB] opacity-15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[200px] -bottom-[400px] h-[800px] w-[800px] rounded-full bg-[#06B6D4] opacity-15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        <div className="grid grid-cols-[1fr_1.2fr] items-start gap-16">
          <ScrollReveal className="sticky top-[104px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-[#34d399] backdrop-blur-sm">
              <FavoriteBorderIcon sx={{ fontSize: 16 }} aria-hidden="true" />
              <span>{pulsenexData.badge}</span>
            </div>

            <h2 className="mb-5 font-display text-[clamp(2.5rem,4vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
              {pulsenexData.titlePrefix}{" "}
              <span className="bg-[linear-gradient(90deg,#60A5FA,#2DD4BF)] bg-clip-text text-transparent">
                {pulsenexData.titleGradient}
              </span>{" "}
              {pulsenexData.titleSuffix}
            </h2>

            <p className="mb-6 text-[1.125rem] leading-[1.7] text-[#94a3b8]">
              {pulsenexData.subtitle}
            </p>

            <motion.a
              href={pulsenexData.ctaHref}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0D9488_100%)] px-7 py-3 text-[15px] font-bold text-white shadow-[0_10px_28px_rgba(29,78,216,0.35)] transition-shadow hover:shadow-[0_14px_34px_rgba(13,148,136,0.42)]"
            >
              <MedicalServicesOutlinedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
              <span>{pulsenexData.ctaLabel}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path
                  d="M4.167 10h11.666m-4.583-4.583L15.833 10l-4.583 4.583"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>

            <div className="mt-8 flex flex-col gap-4">
              {pulsenexData.modules.map((mod) => (
                <div
                  key={mod.label}
                  className="flex items-center gap-3 text-[1.05rem] font-semibold text-[#e2e8f0] transition-transform duration-200 hover:translate-x-1 hover:text-white"
                >
                  <span className="inline-flex w-7 shrink-0 items-center justify-center">
                    <ModuleIcon icon={mod.icon} color={mod.color} />
                  </span>
                  <span>{mod.label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div className="pt-8">
            <ScrollReveal className="mb-10">
              <h3 className="mb-3 font-display text-[1.75rem] font-extrabold tracking-[-0.01em] text-white">
                {pulsenexData.ecosystemHeading}
              </h3>
              <p className="text-[1.05rem] leading-[1.7] text-[#94a3b8]">
                {pulsenexData.ecosystemSubheading}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-2 gap-6">
              {pulsenexData.apps.map((app, idx) => (
                <ScrollReveal
                  key={app.name}
                  delay={(idx % 2) * 0.08}
                  className={app.fullWidth ? "col-span-2" : ""}
                >
                  <motion.div
                    whileHover={{ y: -6, scale: 1.015 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-[8px] bg-slate-900/60 p-8 shadow-xl backdrop-blur-xl transition-colors"
                    style={{
                      border: `1px solid ${app.borderColor}`,
                    }}
                  >
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ background: app.topBarGradient }}
                    />

                    <div className="flex items-center gap-4">
                      <div
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[8px] shadow-md"
                        style={{ background: app.iconBgGradient }}
                      >
                        <AppCardIcon icon={app.icon} />
                      </div>
                      <h4 className="font-display text-[1.25rem] font-bold text-white">
                        {app.name}
                      </h4>
                    </div>

                    <p className="text-[0.95rem] leading-[1.7] text-white/90">
                      {app.desc}
                    </p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
