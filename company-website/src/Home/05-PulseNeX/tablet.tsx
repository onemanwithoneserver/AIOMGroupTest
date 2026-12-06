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
  const sx = { fontSize: 19, color };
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
  const sx = { fontSize: 24, color: "#FFFFFF" };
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

export default function PulseNeXTablet() {
  return (
    <section
      id="pulseneX"
      className="pulseneX-premium relative overflow-hidden bg-[#020617] py-20 text-[#f8fafc]"
    >
      <span id="pulsenex" className="pointer-events-none absolute -top-24 left-0" aria-hidden="true" />
      <span id="products" className="pointer-events-none absolute -top-24 left-0" aria-hidden="true" />

      <div
        className="pointer-events-none absolute -top-[180px] -left-[180px] h-[640px] w-[640px] rounded-full bg-[#2563EB] opacity-15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[180px] -bottom-[300px] h-[640px] w-[640px] rounded-full bg-[#06B6D4] opacity-15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[900px] px-8">
        <ScrollReveal>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-[#34d399] backdrop-blur-sm">
            <FavoriteBorderIcon sx={{ fontSize: 16 }} aria-hidden="true" />
            <span>{pulsenexData.badge}</span>
          </div>

          <h2 className="mb-4 font-display text-[42px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
            {pulsenexData.titlePrefix}{" "}
            <span className="bg-[linear-gradient(90deg,#60A5FA,#2DD4BF)] bg-clip-text text-transparent">
              {pulsenexData.titleGradient}
            </span>{" "}
            {pulsenexData.titleSuffix}
          </h2>

          <p className="mb-6 max-w-2xl text-[1rem] leading-[1.7] text-[#94a3b8]">
            {pulsenexData.subtitle}
          </p>

          <a
            href={pulsenexData.ctaHref}
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0D9488_100%)] px-7 py-3 text-[15px] font-bold text-white shadow-lg"
          >
            <MedicalServicesOutlinedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
            <span>{pulsenexData.ctaLabel}</span>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4.167 10h11.666m-4.583-4.583L15.833 10l-4.583 4.583"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3.5">
            {pulsenexData.modules.map((mod) => (
              <div
                key={mod.label}
                className="flex items-center gap-3 text-[1rem] font-semibold text-[#e2e8f0]"
              >
                <span className="inline-flex w-6 shrink-0 items-center justify-center">
                  <ModuleIcon icon={mod.icon} color={mod.color} />
                </span>
                <span>{mod.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-12">
          <div className="mb-7">
            <h3 className="mb-2.5 font-display text-[1.5rem] font-extrabold text-white">
              {pulsenexData.ecosystemHeading}
            </h3>
            <p className="text-[1rem] leading-[1.65] text-[#94a3b8]">
              {pulsenexData.ecosystemSubheading}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {pulsenexData.apps.map((app) => (
              <motion.div
                key={app.name}
                whileHover={{ y: -4 }}
                className={`group relative flex flex-col gap-4 overflow-hidden rounded-[8px] bg-slate-900/60 p-7 backdrop-blur-xl ${
                  app.fullWidth ? "col-span-2" : ""
                }`}
                style={{ border: `1px solid ${app.borderColor}` }}
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                  style={{ background: app.topBarGradient }}
                />
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] shadow-md"
                    style={{ background: app.iconBgGradient }}
                  >
                    <AppCardIcon icon={app.icon} />
                  </div>
                  <h4 className="font-display text-[1.2rem] font-bold text-white">
                    {app.name}
                  </h4>
                </div>
                <p className="text-[0.925rem] leading-[1.65] text-white/90">
                  {app.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
