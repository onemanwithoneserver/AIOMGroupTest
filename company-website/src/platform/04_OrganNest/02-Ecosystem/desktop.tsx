import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import { PlatformReveal, PlatformSpotlightCard } from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { ecosystemData } from "./data";

const ORGANNEST_SECTIONS = [
  { id: "organnest-ecosystem", label: "Farmers & Consumers", accent: "#0F766E" },
  { id: "organnest-how", label: "How It Works", accent: "#1D4ED8" },
  { id: "organnest-why", label: "Why OrganNest", accent: "#0F766E" },
  { id: "organnest-community", label: "Join OrganNest", accent: "#1D4ED8" },
] as const;

type RoleFilter = "both" | "farmers" | "consumers";

export default function EcosystemDesktop({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const reducedMotion = useReducedMotion();
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("both");

  const tabs: { id: RoleFilter; label: string; accent: string }[] = [
    { id: "both", label: "Full Ecosystem", accent: "#0B2545" },
    { id: "farmers", label: "For Farmers", accent: "#0F766E" },
    { id: "consumers", label: "For Consumers", accent: "#1D4ED8" },
  ];

  return (
    <>
      <PlatformFloatingNav
        productName="OrganNest"
        productAccent="#0F766E"
        heroId="organnest-hero"
        endSectionId="organnest-community"
        sections={ORGANNEST_SECTIONS}
        layoutId="organNestQuickNavPill"
        onNavigate={onNavigate}
      />

      <section
        id="organnest-ecosystem"
        className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
      >
        <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
          <PlatformReveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[660px]">
              <div className="text-[12px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
                {ecosystemData.eyebrow}
              </div>
              <h2 className="mt-2 font-display text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
                {ecosystemData.titleStart}
                <span className="text-[#1D4ED8]">{ecosystemData.titleAccent}</span>
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#475569] dark:text-[var(--text-muted)]">
                {ecosystemData.subtitle}
              </p>
            </div>

            <div className="inline-flex rounded-full border border-[#E1E9F5] bg-white p-1 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]">
              {tabs.map((tab) => {
                const isActive = roleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRoleFilter(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-[#475569] hover:text-[#0F172A] dark:text-[var(--text-muted)] dark:hover:text-[var(--text)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="organNestRoleTab"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: tab.accent }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </PlatformReveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={roleFilter}
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className={`mt-8 grid gap-6 ${
                roleFilter === "both" ? "grid-cols-2" : "grid-cols-1"
              }`}
            >
              {(roleFilter === "both" || roleFilter === "farmers") && (
                <div className="rounded-2xl border border-[#E1E9F5] bg-white p-6 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]">
                  <div className="flex items-center justify-between border-b border-[#E1E9F5] pb-4 dark:border-[var(--border)]">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-xs">
                        <OrganNestIcon name="farm" size={22} />
                      </span>
                      <div>
                        <h3 className="font-display text-[20px] font-extrabold text-[#0F172A] dark:text-[var(--text)]">
                          {ecosystemData.farmersTitle}
                        </h3>
                        <p className="text-[13px] text-[#475569] dark:text-[var(--text-muted)]">
                          {ecosystemData.farmersSubtitle}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#0F766E] px-3 py-1 text-[11px] font-bold text-white uppercase">
                      Growers
                    </span>
                  </div>

                  <div
                    className={`mt-5 grid gap-3.5 ${
                      roleFilter === "farmers" ? "grid-cols-3" : "grid-cols-2"
                    }`}
                  >
                    {ecosystemData.farmerCapabilities.map((cap) => (
                      <PlatformSpotlightCard
                        key={cap.title}
                        className="liquid-glass flex items-start gap-3 rounded-xl p-3.5"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F766E] text-white">
                          <OrganNestIcon name={cap.icon} size={16} />
                        </span>
                        <div className="min-w-0">
                          <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                            {cap.title}
                          </div>
                          <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#475569] dark:text-[var(--text-muted)]">
                            {cap.desc}
                          </p>
                        </div>
                      </PlatformSpotlightCard>
                    ))}
                  </div>
                </div>
              )}

              {(roleFilter === "both" || roleFilter === "consumers") && (
                <div className="rounded-2xl border border-[#E1E9F5] bg-white p-6 shadow-xs dark:border-[var(--border)] dark:bg-[var(--bg)]">
                  <div className="flex items-center justify-between border-b border-[#E1E9F5] pb-4 dark:border-[var(--border)]">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1D4ED8] text-white shadow-xs">
                        <OrganNestIcon name="basket" size={22} />
                      </span>
                      <div>
                        <h3 className="font-display text-[20px] font-extrabold text-[#0F172A] dark:text-[var(--text)]">
                          {ecosystemData.consumersTitle}
                        </h3>
                        <p className="text-[13px] text-[#475569] dark:text-[var(--text-muted)]">
                          {ecosystemData.consumersSubtitle}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#1D4ED8] px-3 py-1 text-[11px] font-bold text-white uppercase">
                      Households
                    </span>
                  </div>

                  <div
                    className={`mt-5 grid gap-3.5 ${
                      roleFilter === "consumers" ? "grid-cols-3" : "grid-cols-2"
                    }`}
                  >
                    {ecosystemData.consumerCapabilities.map((cap) => (
                      <PlatformSpotlightCard
                        key={cap.title}
                        className="liquid-glass flex items-start gap-3 rounded-xl p-3.5"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
                          <OrganNestIcon name={cap.icon} size={16} />
                        </span>
                        <div className="min-w-0">
                          <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                            {cap.title}
                          </div>
                          <p className="mt-0.5 text-[12.5px] leading-[1.45] text-[#475569] dark:text-[var(--text-muted)]">
                            {cap.desc}
                          </p>
                        </div>
                      </PlatformSpotlightCard>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
