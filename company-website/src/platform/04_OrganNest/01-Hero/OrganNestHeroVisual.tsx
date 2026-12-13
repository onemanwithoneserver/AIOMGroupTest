import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../../components/ui/HoverArrow";
import { OrganNestIcon, type OrganNestIconKey } from "../shared";

interface HarvestLot {
  id: string;
  produce: string;
  farm: string;
  distance: string;
  price: string;
  stock: string;
  freshness: string;
  color: string;
  icon: OrganNestIconKey;
  targetSection: string;
}

const HARVEST_LOTS: HarvestLot[] = [
  {
    id: "tomatoes",
    produce: "Heirloom Vine Tomatoes",
    farm: "Green Valley Organics",
    distance: "6 km away",
    price: "RM 8.50 / kg",
    stock: "42 kg fresh stock",
    freshness: "Picked 06:00 AM",
    color: "#E11D48",
    icon: "eco",
    targetSection: "organnest-ecosystem",
  },
  {
    id: "greens",
    produce: "Cameron Highland Greens",
    farm: "Highland Roots Farm",
    distance: "12 km away",
    price: "RM 6.20 / pack",
    stock: "28 packs ready",
    freshness: "Pesticide-free",
    color: "#16A34A",
    icon: "farm",
    targetSection: "organnest-ecosystem",
  },
  {
    id: "honey",
    produce: "Raw Rainforest Honey",
    farm: "Perak Apiary Co-op",
    distance: "19 km away",
    price: "RM 34.00 / jar",
    stock: "15 jars left",
    freshness: "Unfiltered Batch",
    color: "#D97706",
    icon: "verified",
    targetSection: "organnest-why",
  },
  {
    id: "basket",
    produce: "Weekly Farm Box",
    farm: "Sunlit Soil Collective",
    distance: "9 km away",
    price: "RM 45.00 / box",
    stock: "Morning dispatch",
    freshness: "0 Middlemen",
    color: "#0F766E",
    icon: "basket",
    targetSection: "organnest-how",
  },
];

export default function OrganNestHeroVisual({
  compact = false,
}: {
  compact?: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const active = HARVEST_LOTS[activeIdx];

  useEffect(() => {
    if (reducedMotion || paused) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HARVEST_LOTS.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion]);

  function scrollToSection(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <div
      className="relative mx-auto flex w-full max-w-[540px] flex-col gap-4 select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Curved Farm-to-Home Supply Route Canvas */}
      <div className="liquid-glass-card relative overflow-hidden rounded-[26px] p-5 shadow-[0_24px_60px_-22px_rgba(15,118,110,0.28)]">
        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.08em] text-[#0F766E] dark:text-teal-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            Direct Farm-to-Home Route
          </span>
          <span className="rounded-full bg-[#0F766E] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
            0 Middlemen
          </span>
        </div>

        {/* Visual Bezier Route Arc */}
        <div className="relative mt-4 flex items-center justify-between px-2 pt-3 pb-2">
          {/* Farm Endpoint */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0F766E] text-white shadow-md"
            >
              <OrganNestIcon name="farm" size={24} />
            </motion.div>
            <span className="mt-1.5 text-[11px] font-extrabold text-[#0F172A] dark:text-white">
              Registered Farm
            </span>
            <span className="text-[10px] font-medium text-[#64748B] dark:text-slate-400">
              Farmer-Set Price
            </span>
          </div>

          {/* Animated SVG Bezier Connection Path */}
          <div className="relative mx-2 flex-1">
            <svg
              viewBox="0 0 220 64"
              className="h-16 w-full overflow-visible"
              aria-hidden="true"
            >
              <path
                d="M 8 44 Q 110 -12 212 44"
                fill="none"
                stroke="#0F766E"
                strokeOpacity={0.22}
                strokeWidth="2.5"
                strokeDasharray="6 6"
              />
              {!reducedMotion && (
                <motion.path
                  d="M 8 44 Q 110 -12 212 44"
                  fill="none"
                  stroke={active.color}
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.15, pathOffset: 0 }}
                  animate={{ pathLength: [0.15, 0.55, 0.15], pathOffset: [0, 0.45, 0.85] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}
            </svg>
            <div className=" -mt-3 text-center">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#CBD5E1]/80 bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#0F172A] shadow-2xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                <OrganNestIcon name="shipping" size={12} />
                <span>{active.distance} · Direct Dispatch</span>
              </span>
            </div>
          </div>

          {/* Home Endpoint */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
              transition={{
                duration: 2.8,
                delay: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="grid h-12 w-12 place-items-center rounded-2xl bg-[#16A34A] text-white shadow-md"
            >
              <OrganNestIcon name="basket" size={23} />
            </motion.div>
            <span className="mt-1.5 text-[11px] font-extrabold text-[#0F172A] dark:text-white">
              Your Kitchen
            </span>
            <span className="text-[10px] font-medium text-[#64748B] dark:text-slate-400">
              Peak Freshness
            </span>
          </div>
        </div>

        {/* Active Harvest Spot Card */}
        <div className="mt-3 border-t border-[#E2E8F0]/80 pt-3 dark:border-slate-700/70">
          <AnimatePresence mode="wait">
            <motion.button
              key={active.id}
              type="button"
              onClick={() => scrollToSection(active.targetSection)}
              initial={reducedMotion ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
              className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl bg-[#F8FAFC] p-3 text-left transition-colors hover:bg-[#ECFDF5] dark:bg-slate-800/75 dark:hover:bg-slate-800"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                  style={{ backgroundColor: active.color }}
                >
                  <OrganNestIcon name={active.icon} size={20} />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-display text-[14px] font-extrabold text-[#0F172A] dark:text-white">
                      {active.produce}
                    </span>
                    <span className="rounded-full bg-[#16A34A] px-2 py-0.5 text-[10px] font-extrabold text-white">
                      {active.price}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[11.5px] font-medium text-[#475569] dark:text-slate-300">
                    {active.farm} · {active.freshness} · {active.stock}
                  </div>
                </div>
              </div>
              <span style={{ color: active.color }} className="shrink-0">
                <HoverArrow size={15} />
              </span>
            </motion.button>
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Organic Harvest Picker Chips */}
      <div
        className={`grid gap-2 ${compact ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"}`}
      >
        {HARVEST_LOTS.map((lot, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <motion.button
              key={lot.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              className={`flex cursor-pointer flex-col items-start gap-1.5 rounded-2xl border p-2.5 text-left transition-all ${
                isSelected
                  ? "border-transparent text-white shadow-md"
                  : "border-[#DCE7F6] bg-white/95 text-[#0F172A] hover:border-[#16A34A]/50 dark:border-slate-700 dark:bg-slate-900/95 dark:text-white"
              }`}
              style={isSelected ? { backgroundColor: lot.color } : undefined}
            >
              <span
                className="grid h-7 w-7 place-items-center rounded-lg text-white"
                style={{
                  backgroundColor: isSelected ? "rgba(255,255,255,0.22)" : lot.color,
                }}
              >
                <OrganNestIcon name={lot.icon} size={15} />
              </span>
              <div className="w-full truncate font-display text-[11.5px] font-bold">
                {lot.produce}
              </div>
              <div
                className={`text-[10px] font-semibold ${
                  isSelected
                    ? "text-white/90"
                    : "text-[#0F766E] dark:text-teal-300"
                }`}
              >
                {lot.price}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
