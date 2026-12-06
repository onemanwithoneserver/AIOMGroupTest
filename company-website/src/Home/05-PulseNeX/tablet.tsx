import { motion } from "motion/react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D, type Icon3DName } from "../../components/ui/Icon3D";
import {
  pulsenexData,
  type PulseNeXEcosystemApp,
  type PulseNeXModuleItem,
} from "./data";

const MODULE_ICON_MAP: Record<PulseNeXModuleItem["icon"], Icon3DName> = {
  hospital: "hospital",
  ehr: "ehr",
  video: "video",
  ai: "spark",
  pharmacy: "pharmacy",
  lims: "lims",
};

const APP_ICON_MAP: Record<PulseNeXEcosystemApp["icon"], Icon3DName> = {
  clinic: "hospital",
  doc: "ehr",
  network: "network",
  lock: "lock",
  chart: "chart",
};

export default function PulseNeXTablet() {
  return (
    <section
      id="pulseneX"
      className="pulseneX-premium relative overflow-hidden bg-[#020617] py-16 text-[#f8fafc]"
    >
      <span id="pulsenex" className="pointer-events-none absolute -top-24 left-0" aria-hidden="true" />
      <span id="products" className="pointer-events-none absolute -top-24 left-0" aria-hidden="true" />

      <div
        className="pointer-events-none absolute -top-[160px] -left-[160px] h-[520px] w-[520px] rounded-full bg-[#2563EB] opacity-20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[160px] -bottom-[260px] h-[520px] w-[520px] rounded-full bg-[#0D9488] opacity-20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <ScrollReveal className="liquid-glass-dark rounded-[8px] p-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#5EEAD4]">
            <FavoriteBorderIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            <span>{pulsenexData.badge}</span>
          </div>

          <h2 className="mb-4 font-display text-[38px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
            {pulsenexData.titlePrefix}{" "}
            <span className="bg-[linear-gradient(90deg,#60A5FA,#5EEAD4)] bg-clip-text text-transparent">
              {pulsenexData.titleGradient}
            </span>{" "}
            {pulsenexData.titleSuffix}
          </h2>

          <p className="mb-6 max-w-2xl text-[15.5px] leading-[1.7] text-[#E2E8F0]">
            {pulsenexData.subtitle}
          </p>

          <a
            href={pulsenexData.ctaHref}
            className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0D9488_100%)] px-7 py-3 text-[14.5px] font-bold text-white shadow-lg"
          >
            <MedicalServicesOutlinedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
            <span>{pulsenexData.ctaLabel}</span>
            <svg width="17" height="17" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4.167 10h11.666m-4.583-4.583L15.833 10l-4.583 4.583"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-white/12 pt-6">
            {pulsenexData.modules.map((mod) => (
              <div
                key={mod.label}
                className="flex items-center gap-3 text-[14.5px] font-semibold text-[#F8FAFC]"
              >
                <Icon3D name={MODULE_ICON_MAP[mod.icon]} size={28} />
                <span>{mod.label}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <div className="mt-10">
          <div className="mb-6">
            <h3 className="font-display text-[1.45rem] font-extrabold text-white">
              {pulsenexData.ecosystemHeading}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {pulsenexData.apps.map((app) => (
              <motion.div
                key={app.name}
                whileHover={{ y: -4 }}
                className={`group liquid-glass-dark relative flex flex-col gap-3.5 overflow-hidden rounded-[8px] p-6 ${
                  app.fullWidth ? "col-span-2" : ""
                }`}
                style={{ borderColor: app.borderColor }}
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                  style={{ background: app.topBarGradient }}
                />
                <div className="flex items-center gap-3.5">
                  <Icon3D name={APP_ICON_MAP[app.icon]} size={42} />
                  <h4 className="font-display text-[1.15rem] font-bold text-white">
                    {app.name}
                  </h4>
                </div>
                <p className="text-[14px] leading-[1.65] text-[#E2E8F0]">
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
