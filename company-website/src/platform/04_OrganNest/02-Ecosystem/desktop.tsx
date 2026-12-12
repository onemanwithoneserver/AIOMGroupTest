import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { useAppStore } from "../../../components/store/useAppStore";
import { OrganNestIcon } from "../shared";
import { ecosystemData } from "./data";

const ORGANNEST_SECTIONS = [
  { id: "organnest-ecosystem", label: "Farmers & Consumers", accent: "#0F766E" },
  { id: "organnest-how", label: "How It Works", accent: "#1D4ED8" },
  { id: "organnest-why", label: "Why OrganNest", accent: "#0F766E" },
  { id: "organnest-community", label: "Join OrganNest", accent: "#1D4ED8" },
] as const;

type RoleFilter = "both" | "farmers" | "consumers";

export default function EcosystemDesktop() {
  const reducedMotion = useReducedMotion();
  const setServicesSubNavActive = useAppStore((s) => s.setServicesSubNavActive);

  const [showSectionBar, setShowSectionBar] = useState(false);
  const [inViewSection, setInViewSection] = useState<string>("organnest-ecosystem");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("both");

  useEffect(() => {
    let rafId = 0;

    const evaluateBar = () => {
      rafId = 0;
      const heroEl = document.getElementById("organnest-hero");
      const endEl = document.getElementById("organnest-community");
      if (!heroEl || !endEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const endRect = endEl.getBoundingClientRect();
      const active = heroRect.bottom <= 12 && endRect.bottom > 110;
      setShowSectionBar(active);
      setServicesSubNavActive(active);
    };

    const scheduleEval = () => {
      if (!rafId) rafId = window.requestAnimationFrame(evaluateBar);
    };

    evaluateBar();
    window.addEventListener("scroll", scheduleEval, { passive: true });
    window.addEventListener("resize", scheduleEval);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleEval);
      window.removeEventListener("resize", scheduleEval);
      setServicesSubNavActive(false);
    };
  }, [setServicesSubNavActive]);

  useEffect(() => {
    const els = ORGANNEST_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (els.length === 0) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setInViewSection(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -45% 0px", threshold: [0.15, 0.35, 0.6] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  function jumpToSection(id: string) {
    setInViewSection(id);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  const tabs: { id: RoleFilter; label: string; accent: string }[] = [
    { id: "both", label: "Full Ecosystem", accent: "#0B2545" },
    { id: "farmers", label: "For Farmers", accent: "#0F766E" },
    { id: "consumers", label: "For Consumers", accent: "#1D4ED8" },
  ];

  return (
    <>
      <AnimatePresence>
        {showSectionBar && (
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { y: -72, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -72, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6"
          >
            <div className="liquid-glass-pill pointer-events-auto relative mx-auto flex h-[54px] w-fit max-w-full items-center justify-center overflow-hidden rounded-full px-3.5">
              <nav
                aria-label="OrganNest sections"
                className="relative z-10 flex items-center gap-0.5 overflow-x-auto p-1"
              >
                {ORGANNEST_SECTIONS.map((sec) => {
                  const isActive = inViewSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToSection(sec.id)}
                      className={`relative cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-[#0F172A]/80 hover:text-[#1D4ED8] dark:text-slate-200 dark:hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="organNestQuickNavPill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full shadow-sm"
                          style={{ backgroundColor: sec.accent }}
                        />
                      )}
                      {sec.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="organnest-ecosystem"
        className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
      >
        <div className="mx-auto w-full max-w-[1320px] px-[clamp(24px,3.5vw,48px)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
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
          </div>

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
                      <div
                        key={cap.title}
                        className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE]/75 p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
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
                      </div>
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
                      <div
                        key={cap.title}
                        className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE]/75 p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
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
                      </div>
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
