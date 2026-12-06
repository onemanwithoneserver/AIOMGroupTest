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

export default function PulseNeXDesktop() {
  return (
    <section
      id="pulseneX"
      className="pulseneX-premium relative overflow-hidden bg-[#020617] py-20 text-[#f8fafc]"
    >
      <span id="pulsenex" className="pointer-events-none absolute -top-24 left-0" aria-hidden="true" />
      <span id="products" className="pointer-events-none absolute -top-24 left-0" aria-hidden="true" />

      <div
        className="pointer-events-none absolute -top-[180px] -left-[180px] h-[680px] w-[680px] rounded-full bg-[#2563EB] opacity-20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-[180px] -bottom-[320px] h-[680px] w-[680px] rounded-full bg-[#0D9488] opacity-20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <div className="grid grid-cols-[1fr_1.22fr] items-start gap-12">
          <ScrollReveal className="liquid-glass-dark sticky top-[96px] rounded-[8px] p-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#5EEAD4]">
              <FavoriteBorderIcon sx={{ fontSize: 15 }} aria-hidden="true" />
              <span>{pulsenexData.badge}</span>
            </div>

            <h2 className="mb-4 font-display text-[clamp(2.2rem,3.6vw,3.1rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
              {pulsenexData.titlePrefix}{" "}
              <span className="bg-[linear-gradient(90deg,#60A5FA,#5EEAD4)] bg-clip-text text-transparent">
                {pulsenexData.titleGradient}
              </span>{" "}
              {pulsenexData.titleSuffix}
            </h2>

            <p className="mb-6 text-[1rem] leading-[1.7] text-[#E2E8F0]">
              {pulsenexData.subtitle}
            </p>

            <motion.a
              href={pulsenexData.ctaHref}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0D9488_100%)] px-7 py-3 text-[14.5px] font-bold text-white shadow-[0_10px_28px_rgba(29,78,216,0.38)] transition-shadow hover:shadow-[0_14px_34px_rgba(13,148,136,0.45)]"
            >
              <MedicalServicesOutlinedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
              <span>{pulsenexData.ctaLabel}</span>
              <svg
                width="17"
                height="17"
                viewBox="0 0 20 20"
                fill="none"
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

            <div className="mt-7 grid grid-cols-1 gap-3 border-t border-white/12 pt-6">
              {pulsenexData.modules.map((mod) => (
                <div
                  key={mod.label}
                  className="group flex items-center gap-3 text-[15px] font-semibold text-[#F8FAFC] transition-transform duration-200 hover:translate-x-1"
                >
                  <Icon3D name={MODULE_ICON_MAP[mod.icon]} size={30} />
                  <span>{mod.label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal className="mb-6">
              <h3 className="font-display text-[1.6rem] font-extrabold tracking-[-0.015em] text-white">
                {pulsenexData.ecosystemHeading}
              </h3>
            </ScrollReveal>

            <div className="grid grid-cols-2 gap-5">
              {pulsenexData.apps.map((app, idx) => (
                <ScrollReveal
                  key={app.name}
                  delay={(idx % 2) * 0.08}
                  className={app.fullWidth ? "col-span-2" : ""}
                >
                  <motion.div
                    whileHover={{ y: -5, scale: 1.015 }}
                    transition={{ type: "spring", stiffness: 280, damping: 22 }}
                    className="group liquid-glass-dark relative flex h-full flex-col gap-4 overflow-hidden rounded-[8px] p-6"
                    style={{ borderColor: app.borderColor }}
                  >
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-90"
                      style={{ background: app.topBarGradient }}
                    />

                    <div className="flex items-center gap-3.5">
                      <Icon3D name={APP_ICON_MAP[app.icon]} size={46} />
                      <h4 className="font-display text-[1.18rem] font-bold text-white">
                        {app.name}
                      </h4>
                    </div>

                    <p className="text-[0.94rem] leading-[1.68] text-[#E2E8F0]">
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
