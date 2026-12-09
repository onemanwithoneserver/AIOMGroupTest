import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import { serviceCatalog } from "../serviceCatalog";
import { servicesHeroData, type ServicesHeroProps } from "./data";

export default function ServicesHeroMobile({ onNavigate }: ServicesHeroProps) {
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
      className="relative overflow-hidden bg-[linear-gradient(155deg,#050D1E_0%,#0B2545_58%,#081C38_100%)] pt-22 pb-12 text-white"
    >
      <div className="mx-auto w-full px-5">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-[11.5px] font-medium text-slate-400"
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

        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#5EEAD4]">
          {servicesHeroData.eyebrow}
        </p>

        <h1 className="mt-2.5 font-display text-[34px] font-bold leading-[1.06] tracking-[-0.02em] text-white">
          <span className="block">{servicesHeroData.headlineTop}</span>
          <span className="block text-[#5EEAD4]">
            {servicesHeroData.headlineAccent}
          </span>
        </h1>

        <p className="mt-3 text-[14.5px] leading-[1.65] text-slate-300">
          {servicesHeroData.subtitle}
        </p>

        <a
          href="/contact"
          onClick={(e) => {
            if (!onNavigate) return;
            e.preventDefault();
            onNavigate("contact");
          }}
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] bg-[#1D4ED8] px-6 text-[14px] font-semibold text-white"
        >
          <span>{servicesHeroData.primaryCta}</span>
          <ArrowForwardIcon sx={{ fontSize: 15 }} aria-hidden="true" />
        </a>

        <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
          {serviceCatalog.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => jumpToService(service.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 py-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span
                  className="font-display text-[12px] font-bold"
                  style={{ color: service.accentLight }}
                >
                  {service.indexLabel}
                </span>
                <span className="font-display text-[14.5px] font-semibold text-white">
                  {service.title}
                </span>
              </div>
              <ArrowForwardIcon
                sx={{ fontSize: 15 }}
                className="text-slate-400"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
