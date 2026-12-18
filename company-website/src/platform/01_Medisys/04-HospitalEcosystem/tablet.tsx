import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIconBadge, MedisysSegmentedTabs } from "../shared";
import {
  hospitalHubData,
  pulseNexVisionData,
  type HospitalEcosystemProps,
} from "./data";

type EcosystemTab = "hub" | "suite";

const ECO_TABS: readonly { id: EcosystemTab; label: string }[] = [
  { id: "hub", label: "10-Module Hub" },
  { id: "suite", label: "PulseNeX Suite" },
];

export default function HospitalEcosystemTablet({
  onNavigate,
}: HospitalEcosystemProps) {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<EcosystemTab>("hub");
  const allModules = [
    ...hospitalHubData.leftModules,
    ...hospitalHubData.rightModules,
  ];

  return (
    <section
      id="medisys-ecosystem"
      className="relative scroll-mt-[72px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-16 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-[960px] px-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
          <HubOutlinedIcon
            sx={{ fontSize: 15, color: "#0369A1" }}
            aria-hidden="true"
          />
          <span>{hospitalHubData.eyebrow}</span>
        </span>
        <h2 className="mt-3 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {hospitalHubData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {hospitalHubData.titleAccent}
          </span>
        </h2>

        <div className="mt-5">
          <MedisysSegmentedTabs
            tabs={ECO_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="medisysEcosystemTabTablet"
            ariaLabel="Platform architecture views"
          />
        </div>

        <div className="mt-7">
          <AnimatePresence mode="wait">
            {activeTab === "hub" ? (
              <motion.div
                key="hub"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-3.5"
              >
                {allModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_10px_26px_-10px_rgba(15,23,42,0.12)]"
                    style={{ borderColor: `${mod.accent}38` }}
                  >
                    <MedisysIconBadge icon={mod.icon} color={mod.accent} size="sm" />
                    <div className="min-w-0">
                      <div className="font-display text-[13.5px] font-bold text-[#0F172A] dark:text-white">
                        {mod.num} · {mod.title}
                      </div>
                      <p className="mt-1 text-[12px] leading-snug text-[#475569] dark:text-slate-300">
                        {mod.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="suite"
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 gap-4"
              >
                {pulseNexVisionData.products.map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => {
                      if (prod.id === "clinicpro" && onNavigate) onNavigate("clinicpro");
                    }}
                    className="rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_12px_30px_-12px_rgba(15,23,42,0.12)]"
                    style={{ borderColor: `${prod.color}38` }}
                  >
                    <div className="flex items-center gap-3">
                      <MedisysIconBadge icon={prod.icon} color={prod.color} size="sm" />
                      <div>
                        <div className="font-display text-[15px] font-bold text-[#0F172A] dark:text-white">
                          {prod.name}
                        </div>
                        <div className="text-[11px] font-semibold" style={{ color: prod.color }}>
                          {prod.role}
                        </div>
                      </div>
                    </div>
                    <img
                      src={assetUrl(prod.image)}
                      alt={prod.name}
                      loading="lazy"
                      className="mt-3 aspect-[16/9] w-full rounded-[8px] object-cover"
                    />
                    <p className="mt-2.5 text-[12.5px] text-[#475569] dark:text-slate-300">
                      {prod.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
