import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import ScrollReveal from "../../components/animations/ScrollReveal";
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

export default function PulseNeXMobile() {
  return (
    <section
      id="pulseneX"
      className="pulseneX-premium relative overflow-x-clip bg-[#020617] py-14 text-[#f8fafc]"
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
        <div className="absolute -top-[120px] -left-[120px] h-[360px] w-[360px] rounded-full bg-[#2563EB] opacity-20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full px-5">
        <ScrollReveal className="liquid-glass-dark rounded-[8px] p-6">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-400/20 bg-red-600/20 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#EF4444]">
            <FavoriteBorderIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            <span>{pulsenexData.badge}</span>
          </div>

          <h2 className="mb-3 font-display text-[31px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white">
            {pulsenexData.titlePrefix}{" "}
            <span className="bg-[linear-gradient(90deg,#60A5FA,#5EEAD4)] bg-clip-text text-transparent">
              {pulsenexData.titleGradient}
            </span>{" "}
            {pulsenexData.titleSuffix}
          </h2>

          <p className="mb-5 text-[14.5px] leading-[1.65] text-[#E2E8F0]">
            {pulsenexData.subtitle}
          </p>

          <a
            href={pulsenexData.ctaHref}
            className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0D9488_100%)] px-6 text-[14.5px] font-bold text-white shadow-lg"
          >
            <MedicalServicesOutlinedIcon
              sx={{ fontSize: 18 }}
              aria-hidden="true"
            />
            <span>{pulsenexData.ctaLabel}</span>
            <HoverArrow size={17} />
          </a>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/12 pt-5">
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

        <div className="mt-8">
          <div className="mb-5">
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
              Connected Clinical Suite
            </p>
            <h3 className="font-display text-[21px] font-extrabold text-white">
              {pulsenexData.ecosystemHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {pulsenexData.apps.map((app) => (
              <div
                key={app.name}
                className="liquid-glass-dark relative flex flex-col gap-3.5 overflow-hidden rounded-[8px] p-4"
                style={{ borderColor: app.borderColor }}
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                  style={{ background: app.topBarGradient }}
                />

                <div
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border bg-[#050C1F]"
                  style={{ borderColor: app.borderColor }}
                >
                  {app.image ? (
                    <img
                      src={assetUrl(app.image)}
                      alt={app.imageAlt ?? app.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <AppPreviewFrame app={app} iconName={APP_ICON_MAP[app.icon]} />
                  )}
                  <span className="absolute top-2 right-2 rounded-full border border-white/18 bg-[#020617]/75 px-2.5 py-0.5 text-[10px] font-semibold text-[#E2E8F0] backdrop-blur-md">
                    {app.tag}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <Icon3D
                    name={APP_ICON_MAP[app.icon]}
                    size={36}
                    bgGradient={app.iconColor ?? app.iconBgGradient}
                  />
                  <h4 className="font-display text-[1.08rem] font-bold text-white">
                    {app.name}
                  </h4>
                </div>
                <p className="text-[13.5px] leading-[1.65] text-[#CBD5E1]">
                  {app.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
