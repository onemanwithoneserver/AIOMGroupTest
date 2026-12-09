import CheckIcon from "@mui/icons-material/Check";
import { Icon3D } from "../../components/ui/Icon3D";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { useAppStore, type ServiceId } from "../../components/store/useAppStore";
import { serviceCatalog } from "../serviceCatalog";
import ServiceVisualStage from "../components/ServiceVisualStage";
import type { ServiceShowcaseProps } from "./data";

export default function ServiceShowcaseMobile({
  onNavigate,
}: ServiceShowcaseProps) {
  const setSelectedServiceId = useAppStore((s) => s.setSelectedServiceId);

  function scrollToDiscipline(id: ServiceId) {
    setSelectedServiceId(id);
    document
      .getElementById(`service-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div id="service-showcase" className="relative">
      <div className="sticky top-0 z-40 border-y border-[#E1E9F5] bg-white/95 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-950/92">
        <div className="flex items-center gap-1.5 overflow-x-auto px-4 py-2">
          {serviceCatalog.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => scrollToDiscipline(svc.id)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E1E9F5] bg-[#F7FAFE] px-3 py-1 text-[11.5px] font-bold text-[#0F172A] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: svc.color }}
                aria-hidden="true"
              />
              <span>{svc.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {serviceCatalog.map((service, idx) => {
        const isDark = idx % 2 === 1;
        return (
          <section
            key={service.id}
            id={`service-${service.id}`}
            className={`relative scroll-mt-[52px] overflow-hidden py-12 ${
              isDark
                ? "border-y border-white/10 bg-[linear-gradient(155deg,#050D1E_0%,#0A1931_52%,#071526_100%)] text-white"
                : "bg-white text-[#0F172A] dark:bg-[var(--bg)] dark:text-white"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
              style={{ backgroundColor: service.color }}
            />

            <div className="mx-auto w-full px-5">
              <div className="flex items-start gap-3">
                <Icon3D
                  name={service.icon}
                  size={40}
                  bgGradient={service.color}
                  flat
                />
                <div>
                  <div
                    className="font-display text-[11px] font-black tracking-[0.12em]"
                    style={{
                      color: isDark ? service.accentLight : service.color,
                    }}
                  >
                    DISCIPLINE {service.indexLabel}
                  </div>
                  <h2
                    className={`mt-0.5 font-display text-[24px] font-bold leading-tight ${
                      isDark ? "text-white" : "text-[#0F172A] dark:text-white"
                    }`}
                  >
                    {service.title}
                  </h2>
                </div>
              </div>

              <p
                className={`mt-3 text-[14px] leading-[1.65] ${
                  isDark
                    ? "text-slate-300"
                    : "text-[#475569] dark:text-slate-300"
                }`}
              >
                {service.overview}
              </p>

              <div className="mt-5">
                <ServiceVisualStage service={service} darkSurface={isDark} />
              </div>

              <div className="mt-5 space-y-2.5">
                {service.capabilities.map((cap) => (
                  <div
                    key={cap.title}
                    className={`rounded-[8px] border p-3.5 ${
                      isDark
                        ? "border-white/12 bg-white/[0.04]"
                        : "border-[#E1E9F5] bg-[#F7FAFE] dark:border-slate-800 dark:bg-slate-900/75"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: service.color }}
                      >
                        <CheckIcon sx={{ fontSize: 11 }} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-[13px] font-bold">
                          {cap.title}
                        </h3>
                        <p
                          className={`mt-0.5 text-[12.5px] leading-[1.5] ${
                            isDark
                              ? "text-slate-300"
                              : "text-[#475569] dark:text-slate-300"
                          }`}
                        >
                          {cap.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-1.5 border-t border-current/10 pt-4 text-[12.5px]">
                {service.deliverables.map((del, delIdx) => (
                  <div key={del} className="flex items-start gap-2">
                    <span
                      className="font-display font-bold"
                      style={{
                        color: isDark ? service.accentLight : service.color,
                      }}
                    >
                      {String(delIdx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={
                        isDark
                          ? "text-slate-200"
                          : "text-[#334155] dark:text-slate-200"
                      }
                    >
                      {del}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="/contact"
                onClick={(e) => {
                  if (!onNavigate) return;
                  e.preventDefault();
                  setSelectedServiceId(service.id);
                  onNavigate("contact");
                }}
                style={{ backgroundColor: service.color }}
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-5 text-[13.5px] font-semibold text-white"
              >
                <span>Get {service.shortLabel} Consultation</span>
                <HoverArrow size={14} />
              </a>
            </div>
          </section>
        );
      })}
    </div>
  );
}
