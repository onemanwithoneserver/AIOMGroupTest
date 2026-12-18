import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { MedisysIconBadge, MedisysSegmentedTabs } from "../shared";
import {
  hospitalHubData,
  pulseNexVisionData,
  type HospitalEcosystemProps,
} from "./data";

type EcosystemTab = "hub" | "suite";

const ECO_TABS: readonly { id: EcosystemTab; label: string }[] = [
  { id: "hub", label: "10 Modules" },
  { id: "suite", label: "PulseNeX Suite" },
];

export default function HospitalEcosystemMobile({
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
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-12 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full px-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1]/70 bg-[var(--surface-solid)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F172A] shadow-xs dark:border-slate-700 dark:text-slate-100">
          <HubOutlinedIcon
            sx={{ fontSize: 14, color: "#0369A1" }}
            aria-hidden="true"
          />
          <span>{hospitalHubData.eyebrow}</span>
        </span>
        <h2 className="mt-2.5 font-display text-[26px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
          {hospitalHubData.titleLead}{" "}
          <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
            {hospitalHubData.titleAccent}
          </span>
        </h2>

        <div className="mt-4">
          <MedisysSegmentedTabs
            tabs={ECO_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="medisysEcosystemTabMobile"
            ariaLabel="Platform architecture views"
            compact
          />
        </div>

        <div className="mt-5">
          <AnimatePresence mode="wait">
            {activeTab === "hub" ? (
              <motion.div
                key="hub"
                initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-2.5"
              >
                {allModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="flex items-start gap-3 rounded-[14px] border bg-[var(--surface-solid)] p-3.5 shadow-[0_8px_20px_-8px_rgba(15,23,42,0.12)]"
                    style={{ borderColor: `${mod.accent}38` }}
                  >
                    <MedisysIconBadge icon={mod.icon} color={mod.accent} size="sm" />
                    <div className="min-w-0">
                      <div className="font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                        {mod.num} · {mod.title}
                      </div>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[#475569] dark:text-slate-300">
                        {mod.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="suite"
                initial={reducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="space-y-3"
              >
                {pulseNexVisionData.products.map((prod) => (
                  <div
                    key={prod.id}
                    onClick={() => {
                      if (prod.id === "clinicpro" && onNavigate) onNavigate("clinicpro");
                    }}
                    className="rounded-[14px] border bg-[var(--surface-solid)] p-4 shadow-[0_10px_24px_-8px_rgba(15,23,42,0.12)]"
                    style={{ borderColor: `${prod.color}38` }}
                  >
                    <div className="flex items-center gap-2.5">
                      <MedisysIconBadge icon={prod.icon} color={prod.color} size="sm" />
                      <div>
                        <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                          {prod.name}
                        </div>
                        <div className="text-[11px] font-semibold" style={{ color: prod.color }}>
                          {prod.role}
                        </div>
                      </div>
                    </div>
                    <p className="mt-2 text-[12px] text-[#475569] dark:text-slate-300">
                      {prod.description}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {prod.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#334155] dark:text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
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
