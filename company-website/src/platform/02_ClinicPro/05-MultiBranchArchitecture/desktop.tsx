import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { ClinicProIcon } from "../shared";
import { multiBranchData } from "./data";

type BranchTab = "hierarchy" | "centre";

const BRANCH_TABS: readonly { id: BranchTab; label: string }[] = [
  { id: "hierarchy", label: "Enterprise Hierarchy" },
  { id: "centre", label: "ClinicPro at the Centre" },
];

export default function MultiBranchArchitectureDesktop() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<BranchTab>("hierarchy");
  const [activeNodeId, setActiveNodeId] = useState(multiBranchData.hubNodes[0].id);

  const activeNode =
    multiBranchData.hubNodes.find((n) => n.id === activeNodeId) ??
    multiBranchData.hubNodes[0];

  const leftNodes = multiBranchData.hubNodes.slice(3, 6);
  const rightNodes = multiBranchData.hubNodes.slice(0, 3);

  return (
    <section
      id="clinicpro-multibranch"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[650px]">
            <PlatformEyebrowPill
              icon={
                <AccountTreeOutlinedIcon
                  sx={{ fontSize: 15, color: "#0369A1" }}
                  aria-hidden="true"
                />
              }
              label={multiBranchData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {multiBranchData.titleLead}{" "}
              <span className="bg-[linear-gradient(90deg,#1D4ED8,#0F766E)] bg-clip-text text-transparent">
                {multiBranchData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={BRANCH_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
            layoutId="clinicProMultiTabPill"
            ariaLabel="Multi-branch architecture views"
          />
        </div>

        <div className="mt-9">
          <AnimatePresence mode="wait">
            {activeTab === "hierarchy" ? (
              <motion.div
                key="hierarchy"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {/* 6-Level Connected Hierarchy Strip */}
                <div className="flex items-center justify-between gap-2 rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--bg-subtle)] p-4 dark:border-slate-700/80">
                  {multiBranchData.hierarchy.map((tier, idx) => (
                    <div key={tier.label} className="flex flex-1 items-center gap-2">
                      <motion.div
                        whileHover={reducedMotion ? undefined : { y: -2 }}
                        className="flex flex-1 items-center gap-2.5 rounded-[10px] border bg-[var(--surface-solid)] px-3 py-2.5 shadow-xs"
                        style={{ borderColor: `${tier.color}38` }}
                      >
                        <PlatformIconTile color={tier.color} size="sm">
                          <ClinicProIcon name={tier.icon} size={14} />
                        </PlatformIconTile>
                        <span className="truncate font-display text-[12px] font-bold text-[#0F172A] dark:text-white">
                          {tier.label}
                        </span>
                      </motion.div>
                      {idx < multiBranchData.hierarchy.length - 1 && (
                        <ChevronRightIcon
                          sx={{ fontSize: 16 }}
                          className="shrink-0 text-[#94A3B8]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Editorial Reception Visual + 3 Governance Pillars */}
                <div className="grid grid-cols-12 items-stretch gap-6">
                  <div className="col-span-5 overflow-hidden rounded-[14px] border border-[#CBD5E1]/75 bg-[var(--surface-solid)] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.13)] dark:border-slate-700/80">
                    <div className="relative h-full min-h-[250px] w-full overflow-hidden">
                      <img
                        src={assetUrl("/images/clinicpro/multi-branch-clinic.jpg")}
                        alt="Modern multi-branch outpatient clinic reception"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/82 via-[#0B2545]/15 to-transparent"
                      />
                      <div className="absolute right-4 bottom-4 left-4 text-white">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#5EEAD4] backdrop-blur-md">
                          Multi-Branch Sync
                        </span>
                        <div className="mt-1.5 font-display text-[16px] font-bold">
                          Single Clinic to Healthcare Group
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-7 grid grid-cols-1 gap-4">
                    {multiBranchData.pillars.map((p, idx) => {
                      const accent = idx === 0 ? "#0F766E" : idx === 1 ? "#0369A1" : "#1D4ED8";
                      return (
                        <motion.div
                          key={p.title}
                          whileHover={reducedMotion ? undefined : { x: 4 }}
                          transition={{ type: "spring", stiffness: 340, damping: 24 }}
                          className="flex items-center gap-4 rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                          style={{ borderColor: `${accent}38` }}
                        >
                          <PlatformIconTile color={accent} size="md">
                            <ClinicProIcon name={p.icon} size={18} />
                          </PlatformIconTile>
                          <div>
                            <h3 className="font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
                              {p.title}
                            </h3>
                            <p className="mt-0.5 text-[13px] text-[#475569] dark:text-slate-300">
                              {p.detail}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="centre"
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-[1fr_240px_1fr] items-center gap-8">
                  <div className="space-y-3">
                    {leftNodes.map((node) => {
                      const isSelected = node.id === activeNodeId;
                      return (
                        <motion.button
                          key={node.id}
                          type="button"
                          onMouseEnter={() => setActiveNodeId(node.id)}
                          onClick={() => setActiveNodeId(node.id)}
                          whileHover={reducedMotion ? undefined : { x: 3 }}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-[14px] border bg-[var(--surface-solid)] px-4 py-3.5 text-left transition-all"
                          style={{
                            borderColor: isSelected ? node.color : `${node.color}38`,
                            boxShadow: isSelected
                              ? `0 12px 26px -10px ${node.color}42, 0 0 0 1px ${node.color}`
                              : "0 6px 18px -6px rgba(15,23,42,0.08)",
                          }}
                        >
                          <PlatformIconTile color={node.color} size="sm">
                            <ClinicProIcon name={node.icon} size={15} />
                          </PlatformIconTile>
                          <span className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                            {node.label}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="flex justify-center">
                    <div className="relative flex h-[200px] w-[200px] flex-col items-center justify-center rounded-full border-4 border-white bg-[linear-gradient(145deg,#0B2545_0%,#1D4ED8_55%,#0F766E_100%)] text-center text-white shadow-[0_24px_56px_-14px_rgba(29,78,216,0.48)] dark:border-slate-800">
                      <PlatformIconTile color="#0F766E" size="md">
                        <ClinicProIcon name="hospital" size={18} />
                      </PlatformIconTile>
                      <div className="mt-2 font-display text-[18px] font-extrabold">
                        ClinicPro
                      </div>
                      <div className="text-[11px] font-semibold text-sky-100">
                        Unified Clinic Core
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {rightNodes.map((node) => {
                      const isSelected = node.id === activeNodeId;
                      return (
                        <motion.button
                          key={node.id}
                          type="button"
                          onMouseEnter={() => setActiveNodeId(node.id)}
                          onClick={() => setActiveNodeId(node.id)}
                          whileHover={reducedMotion ? undefined : { x: -3 }}
                          className="flex w-full cursor-pointer items-center gap-3 rounded-[14px] border bg-[var(--surface-solid)] px-4 py-3.5 text-left transition-all"
                          style={{
                            borderColor: isSelected ? node.color : `${node.color}38`,
                            boxShadow: isSelected
                              ? `0 12px 26px -10px ${node.color}42, 0 0 0 1px ${node.color}`
                              : "0 6px 18px -6px rgba(15,23,42,0.08)",
                          }}
                        >
                          <PlatformIconTile color={node.color} size="sm">
                            <ClinicProIcon name={node.icon} size={15} />
                          </PlatformIconTile>
                          <span className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                            {node.label}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="mt-6 rounded-[14px] border bg-[var(--surface-solid)] px-6 py-4 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]"
                  style={{ borderColor: `${activeNode.color}38` }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeNode.id}
                      initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-center gap-3"
                    >
                      <PlatformIconTile color={activeNode.color} size="sm">
                        <ClinicProIcon name={activeNode.icon} size={15} />
                      </PlatformIconTile>
                      <div>
                        <span className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                          {activeNode.label}:
                        </span>{" "}
                        <span className="text-[13px] text-[#475569] dark:text-slate-300">
                          {activeNode.detail}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
