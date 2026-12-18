import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import AgricultureOutlinedIcon from "@mui/icons-material/AgricultureOutlined";
import { assetUrl } from "../../../components/data/siteData";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import {
  PlatformEyebrowPill,
  PlatformIconTile,
  PlatformSegmentedTabs,
} from "../../_shared/PlatformPrimitives";
import { OrganNestIcon } from "../shared";
import { ecosystemData } from "./data";

type RoleTab = "farmers" | "consumers";

const ROLE_TABS: readonly { id: RoleTab; label: string; accent: string }[] = [
  { id: "farmers", label: "For Farmers", accent: "#0F766E" },
  { id: "consumers", label: "For Consumers", accent: "#1D4ED8" },
];

export default function EcosystemDesktop() {
  const reducedMotion = useReducedMotion();
  const [role, setRole] = useState<RoleTab>("farmers");

  const isFarmers = role === "farmers";
  const accent = isFarmers ? "#0F766E" : "#1D4ED8";
  const items = isFarmers
    ? ecosystemData.farmerCapabilities
    : ecosystemData.consumerCapabilities;
  const photo = isFarmers
    ? "/images/organnest/fresh-harvest.jpg"
    : "/images/organnest/farm-produce.jpg";
  const photoTitle = isFarmers ? ecosystemData.farmersTitle : ecosystemData.consumersTitle;
  const photoSub = isFarmers ? ecosystemData.farmersSubtitle : ecosystemData.consumersSubtitle;

  return (
    <section
      id="organnest-ecosystem"
      className="relative scroll-mt-[68px] border-t border-[#CBD5E1]/65 bg-[var(--bg-subtle)] py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(24px,3.5vw,48px)]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[660px]">
            <PlatformEyebrowPill
              icon={
                <AgricultureOutlinedIcon
                  sx={{ fontSize: 15, color: "#0F766E" }}
                  aria-hidden="true"
                />
              }
              label={ecosystemData.eyebrow}
            />
            <h2 className="mt-3 font-display text-[clamp(30px,3.1vw,42px)] leading-[1.1] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-white">
              {ecosystemData.titleStart}
              <span className="bg-[linear-gradient(90deg,#0F766E,#1D4ED8)] bg-clip-text text-transparent">
                {ecosystemData.titleAccent}
              </span>
            </h2>
          </div>

          <PlatformSegmentedTabs
            tabs={ROLE_TABS}
            activeId={role}
            onChange={setRole}
            layoutId="organNestRoleTabPill"
            ariaLabel="OrganNest audience views"
          />
        </div>

        <div className="mt-9 grid grid-cols-12 items-stretch gap-6">
          {/* Synchronized Editorial Farm Photo Card */}
          <div
            className="col-span-5 overflow-hidden rounded-[14px] border bg-slate-900 shadow-[0_18px_42px_-16px_rgba(15,23,42,0.24)] transition-colors duration-300"
            style={{ borderColor: `${accent}45` }}
          >
            <div className="relative h-full min-h-[340px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={role}
                  initial={reducedMotion ? false : { opacity: 0, scale: 1.07 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={assetUrl(photo)}
                    alt={photoTitle}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/88 via-[#0B2545]/25 to-transparent" />
                  <div className="absolute right-5 bottom-5 left-5 text-white">
                    <span
                      className="inline-flex rounded-full px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: accent }}
                    >
                      {photoTitle}
                    </span>
                    <div className="mt-2 font-display text-[18px] font-extrabold leading-snug">
                      {photoSub}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 6 Capability Cards */}
          <div className="col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={role}
                role="tabpanel"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="grid h-full grid-cols-2 gap-4"
              >
                {items.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={reducedMotion ? undefined : { y: -3 }}
                    transition={{
                      opacity: { duration: 0.25, delay: idx * 0.04 },
                      y: { type: "spring", stiffness: 320, damping: 24 },
                    }}
                    className="flex flex-col justify-center rounded-[14px] border bg-[var(--surface-solid)] p-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)] transition-shadow hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)]"
                    style={{ borderColor: `${accent}38` }}
                  >
                    <div className="flex items-center gap-3">
                      <PlatformIconTile color={accent} size="sm">
                        <OrganNestIcon name={item.icon} size={15} />
                      </PlatformIconTile>
                      <h3 className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-[#475569] dark:text-slate-300">
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
