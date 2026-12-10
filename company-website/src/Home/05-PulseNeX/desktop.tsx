import { motion } from "motion/react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { GlassSpotlightCard } from "../../components/animations/LiquidPrimitives";
import { assetUrl } from "../../components/data/siteData";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { Icon3D, type Icon3DName } from "../../components/ui/Icon3D";
import { AppPreviewFrame } from "./AppPreviewFrame";
import {
  pulsenexData,
  type PulseNeXEcosystemApp,
  type PulseNeXModuleItem,
} from "./data";

const MODULE_ICON_MAP: Record<PulseNeXModuleItem["icon"], Icon3DName> = {
  hospital: "hospital",
  ehr: "ehr",
  video: "video",
  ai: "agent",
  pharmacy: "pharmacy",
  lims: "lims",
};

const APP_ICON_MAP: Record<PulseNeXEcosystemApp["icon"], Icon3DName> = {
  clinic: "hospital",
  doc: "ehr",
  network: "network",
  lock: "lock",
  chart: "chart",
  org: "network",
  workforce: "agent",
};

export default function PulseNeXDesktop() {
  return (
    <section
      id="pulseneX"
      className="pulseneX-premium relative bg-[#020617] py-20 text-[#f8fafc]"
    >
      <span
        id="pulsenex"
        className="pointer-events-none absolute -top-24 left-0"
        aria-hidden="true"
      />
      <span
        id="products"
        className="pointer-events-none absolute -top-24 left-0"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-[180px] -left-[180px] h-[680px] w-[680px] rounded-full bg-[#2563EB] opacity-20 blur-3xl" />
        <div className="absolute -right-[180px] -bottom-[320px] h-[680px] w-[680px] rounded-full bg-[#0D9488] opacity-20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <div className="grid grid-cols-[0.94fr_1.3fr] gap-10 xl:gap-12">
          <div>
            <div className="sticky top-[88px]">
              <div className="liquid-glass-dark glass-spotlight rounded-[8px] p-8">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-600/20 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#EF4444]">
                <FavoriteBorderIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                <span>{pulsenexData.badge}</span>
              </div>

              <h2 className="mb-4 font-display text-[clamp(2.1rem,3.3vw,2.95rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white">
                {pulsenexData.titlePrefix}{" "}
                <span className="bg-[linear-gradient(90deg,#60A5FA,#5EEAD4)] bg-clip-text text-transparent">
                  {pulsenexData.titleGradient}
                </span>{" "}
                {pulsenexData.titleSuffix}
              </h2>

              <p className="mb-6 text-[0.98rem] leading-[1.7] text-[#E2E8F0]">
                {pulsenexData.subtitle}
              </p>

              <motion.a
                href={pulsenexData.ctaHref}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0D9488_100%)] px-7 py-3 text-[14.5px] font-bold text-white shadow-[0_10px_28px_rgba(29,78,216,0.38)] transition-shadow hover:shadow-[0_14px_34px_rgba(13,148,136,0.45)]"
              >
                <MedicalServicesOutlinedIcon
                  sx={{ fontSize: 18 }}
                  aria-hidden="true"
                />
                <span>{pulsenexData.ctaLabel}</span>
                <HoverArrow size={17} />
              </motion.a>

              <div className="mt-7 grid grid-cols-1 gap-3 border-t border-white/12 pt-6">
                {pulsenexData.modules.map((mod) => (
                  <div
                    key={mod.label}
                    className="group flex items-center gap-3 text-[15px] font-semibold text-[#F8FAFC] transition-transform duration-200 hover:translate-x-1"
                  >
                    <Icon3D name={MODULE_ICON_MAP[mod.icon]} size={32} />
                    <span>{mod.label}</span>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </div>
          <div>
            <ScrollReveal className="mb-6 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="mb-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                  Connected Clinical Suite
                </p>
                <h3 className="font-display text-[1.65rem] font-extrabold leading-[1.2] tracking-[-0.015em] text-white">
                  {pulsenexData.ecosystemHeading}
                </h3>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-2 gap-5">
              {pulsenexData.apps.map((app, idx) => (
                <ScrollReveal
                  key={app.name}
                  delay={(idx % 2) * 0.08}
                  className={app.fullWidth ? "col-span-2" : ""}
                >
                  <GlassSpotlightCard
                    dark
                    lift={-5}
                    className={`group relative h-full overflow-hidden ${app.fullWidth
                        ? "grid grid-cols-[1fr_1.18fr] items-center gap-6 p-6"
                        : "flex flex-col gap-4 p-5"
                      }`}
                    style={{ borderColor: app.borderColor }}
                  >
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] opacity-90"
                      style={{ background: app.topBarGradient }}
                    />

                    {app.fullWidth ? (
                      <>
                        <div className="flex flex-col gap-3.5">
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <Icon3D
                                name={APP_ICON_MAP[app.icon]}
                                size={42}
                                bgGradient={app.iconColor ?? app.iconBgGradient}
                              />
                              <h4 className="font-display text-[1.22rem] font-bold text-white">
                                {app.name}
                              </h4>
                            </div>
                            <span className="rounded-full border border-white/15 bg-white/8 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] text-[#F9A8D4]">
                              {app.tag}
                            </span>
                          </div>
                          <p className="text-[0.94rem] leading-[1.68] text-[#E2E8F0]">
                            {app.desc}
                          </p>
                        </div>

                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-white/12 bg-[#050C1F] shadow-[0_14px_30px_-10px_rgba(2,6,23,0.75)]">
                          {app.image ? (
                            <img
                              src={assetUrl(app.image)}
                              alt={app.imageAlt ?? app.name}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                            />
                          ) : (
                            <AppPreviewFrame app={app} iconName={APP_ICON_MAP[app.icon]} />
                          )}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05)_0%,transparent_35%,rgba(2,6,23,0.22)_100%)]"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div
                          className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border bg-[#050C1F] shadow-[0_12px_26px_-10px_rgba(2,6,23,0.7)]"
                          style={{ borderColor: app.borderColor }}
                        >
                          {app.image ? (
                            <img
                              src={assetUrl(app.image)}
                              alt={app.imageAlt ?? app.name}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                            />
                          ) : (
                            <AppPreviewFrame app={app} iconName={APP_ICON_MAP[app.icon]} />
                          )}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04)_0%,transparent_40%,rgba(2,6,23,0.25)_100%)]"
                          />
                          <span className="absolute top-2.5 right-2.5 rounded-full border border-white/18 bg-[#020617]/75 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-[0.04em] text-[#E2E8F0] backdrop-blur-md">
                            {app.tag}
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col gap-2.5">
                          <div className="flex items-center gap-3">
                            <Icon3D
                              name={APP_ICON_MAP[app.icon]}
                              size={38}
                              bgGradient={app.iconColor ?? app.iconBgGradient}
                            />
                            <h4 className="font-display text-[1.14rem] font-bold text-white">
                              {app.name}
                            </h4>
                          </div>

                          <p className="text-[0.91rem] leading-[1.64] text-[#CBD5E1]">
                            {app.desc}
                          </p>
                        </div>
                      </>
                    )}
                  </GlassSpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
