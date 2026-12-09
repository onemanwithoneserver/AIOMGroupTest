import { motion } from "motion/react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import { serviceCatalog } from "../serviceCatalog";
import { servicesHeroData, type ServicesHeroProps } from "./data";

export default function ServicesHeroTablet({ onNavigate }: ServicesHeroProps) {
  const reducedMotion = useReducedMotion();
  const setSelectedServiceId = useAppStore((s) => s.setSelectedServiceId);

  function jumpToService(id: ServiceId) {
    setSelectedServiceId(id);
    document
      .getElementById(`service-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <section
      id="services-hero"
      className="relative overflow-hidden bg-[linear-gradient(155deg,#050D1E_0%,#0B2545_58%,#081C38_100%)] pt-26 pb-14 text-white"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1040px] px-7">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-[12px] font-medium text-slate-400"
        >
          <a
            href="/"
            onClick={(e) => {
              if (!onNavigate) return;
              e.preventDefault();
              onNavigate("home");
            }}
            className="hover:text-white"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-[#5EEAD4]">Services</span>
        </nav>

        <div className="grid grid-cols-12 items-start gap-8">
          <div className="col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5EEAD4]">
              {servicesHeroData.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-[42px] font-bold leading-[1.05] tracking-[-0.025em] text-white">
              <span className="block">{servicesHeroData.headlineTop}</span>
              <span className="block text-[#5EEAD4]">
                {servicesHeroData.headlineAccent}
              </span>
            </h1>
            <p className="mt-4 text-[15px] leading-[1.68] text-slate-300">
              {servicesHeroData.subtitle}
            </p>

            <a
              href="/contact"
              onClick={(e) => {
                if (!onNavigate) return;
                e.preventDefault();
                onNavigate("contact");
              }}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#1D4ED8] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#2563EB]"
            >
              <span>{servicesHeroData.primaryCta}</span>
              <ArrowForwardIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            </a>
          </div>

          <div className="col-span-6 divide-y divide-white/15 border-y border-white/15">
            {serviceCatalog.map((service) => (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => jumpToService(service.id)}
                whileHover={reducedMotion ? undefined : { x: 4 }}
                className="group flex w-full cursor-pointer items-center justify-between gap-3 py-3 px-1.5 text-left hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="font-display text-[12px] font-bold"
                    style={{ color: service.accentLight }}
                  >
                    {service.indexLabel}
                  </span>
                  <span className="font-display text-[14.5px] font-semibold text-white group-hover:text-[#5EEAD4]">
                    {service.title}
                  </span>
                </div>
                <ArrowForwardIcon
                  sx={{ fontSize: 15 }}
                  className="text-slate-400 group-hover:text-[#5EEAD4]"
                  aria-hidden="true"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
