import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import { motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { PlatformHeroStage } from "../../_shared/PlatformPrimitives";
import { medisysHeroData, type MedisysSectionProps } from "./data";
import MedisysHeroVisual from "./MedisysHeroVisual";

export default function MedisysHeroTablet({ onNavigate }: MedisysSectionProps) {
  const reducedMotion = useReducedMotion();

  function scrollToPlatform() {
    document
      .getElementById("medisys-journey")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <section
      id="medisys-hero"
      className="hero-surface relative overflow-hidden pt-28 pb-14"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-8 h-72 w-72 rounded-full bg-[#38BDF8]/16 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[960px] px-7">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-[13px] font-semibold text-[var(--text-muted)]"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            className="hover:text-[#1D4ED8] dark:hover:text-sky-400"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#1D4ED8] dark:text-sky-300">MEDISYS™</span>
        </nav>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/75 bg-white/90 py-1 pr-3.5 pl-1.5 text-[12px] font-bold uppercase tracking-[0.09em] text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#1D4ED8] text-white">
            <LocalHospitalOutlinedIcon sx={{ fontSize: 14 }} aria-hidden="true" />
          </span>
          <span>{medisysHeroData.eyebrow}</span>
        </div>

        <h1 className="mt-4 font-display text-[40px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A] dark:text-white">
          <span className="block">{medisysHeroData.headlineTop}</span>
          <span className="block bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
            {medisysHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3.5 max-w-[700px] text-[15.5px] leading-[1.68] text-[#334155] dark:text-slate-200">
          {medisysHeroData.subtitle}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <motion.a
            href="/contact"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("contact");
            }}
            whileHover={reducedMotion ? undefined : { scale: 1.025, y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="liquid-glass-cta group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-6 text-[14px] font-semibold text-white"
          >
            <span>{medisysHeroData.primaryCta}</span>
            <HoverArrow size={16} />
          </motion.a>
          <a
            href="#medisys-journey"
            onClick={(e) => {
              e.preventDefault();
              scrollToPlatform();
            }}
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#CBD5E1] bg-white/90 px-5 text-[14px] font-semibold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100"
          >
            {medisysHeroData.secondaryCta}
          </a>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#CBD5E1]/75 pt-4 dark:border-slate-700/75">
          {medisysHeroData.standards.map((item) => (
            <div key={item.title} className="flex items-start gap-2.5">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#0F766E] text-white">
                <VerifiedOutlinedIcon sx={{ fontSize: 13 }} aria-hidden="true" />
              </span>
              <div>
                <div className="text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                  {item.title}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#475569] dark:text-slate-300">
                  {item.detail}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-9">
          <PlatformHeroStage
            variant="medisys"
            consoleLabel="Live Clinical Hub"
            meshLabel="3D Hospital Core"
            height3DClass="h-[360px]"
            enableTilt={false}
          >
            <MedisysHeroVisual />
          </PlatformHeroStage>
        </div>
      </div>
    </section>
  );
}
