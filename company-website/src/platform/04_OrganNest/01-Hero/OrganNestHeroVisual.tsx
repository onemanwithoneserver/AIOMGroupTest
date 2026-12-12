import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "../../../components/hooks/useReducedMotion";
import { OrganNestIcon, type OrganNestIconKey } from "../shared";

type PreviewTabId = "market" | "farmer" | "delivery" | "trace";

interface PreviewTab {
  id: PreviewTabId;
  label: string;
  badge: string;
  icon: OrganNestIconKey;
}

const PREVIEW_TABS: PreviewTab[] = [
  { id: "market", label: "Fresh Market", badge: "Live Produce", icon: "basket" },
  { id: "farmer", label: "Farm Profile", badge: "Seller Hub", icon: "farm" },
  { id: "delivery", label: "Direct Order", badge: "Farm-to-Home", icon: "shipping" },
  { id: "trace", label: "Fair Pricing", badge: "0 Middlemen", icon: "verified" },
];

const PRODUCE_ITEMS = [
  {
    name: "Heirloom Vine Tomatoes",
    farm: "Green Valley Organics · 6 km",
    price: "RM 8.50 / kg",
    stock: "42 kg available",
    tag: "Harvested today",
  },
  {
    name: "Cameron Highland Greens",
    farm: "Highland Roots Farm · 12 km",
    price: "RM 6.20 / pack",
    stock: "28 packs ready",
    tag: "Organic",
  },
  {
    name: "Raw Rainforest Honey",
    farm: "Perak Apiary Co-op · 19 km",
    price: "RM 34.00 / jar",
    stock: "15 jars left",
    tag: "Farm direct",
  },
];

const FARMER_ORDERS = [
  { id: "ORD-408", buyer: "Aisha R.", items: "Tomatoes (3 kg), Spinach (2)", status: "Confirmed", tone: "teal" },
  { id: "ORD-409", buyer: "Daniel K.", items: "Raw Honey (2 jars)", status: "Awaiting Confirm", tone: "blue" },
  { id: "ORD-410", buyer: "Priya M.", items: "Fresh Greens Box", status: "Out for Delivery", tone: "teal" },
];

const DELIVERY_STAGES = [
  { step: "01", label: "Order placed directly with Green Valley Organics", time: "07:15 AM", done: true },
  { step: "02", label: "Farmer confirmed stock & freshly harvested batch", time: "07:42 AM", done: true },
  { step: "03", label: "Packed at farm gate with traceable origin badge", time: "08:30 AM", done: true },
  { step: "04", label: "Direct farm-to-home delivery in progress", time: "ETA 10:15 AM", done: false },
];

export default function OrganNestHeroVisual() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PREVIEW_TABS.length);
    }, 4400);
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused]);

  const activeTab = PREVIEW_TABS[activeIdx];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="platform-dark-console relative overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B172A] p-4 text-white shadow-[0_24px_64px_-20px_rgba(11,37,69,0.55)]"
    >
      {/* Auto-cycle progress accent */}
      {!reducedMotion && (
        <motion.div
          key={`${activeIdx}-${paused ? "p" : "r"}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: paused ? 0.35 : 1 }}
          transition={{ duration: paused ? 0.2 : 4.4, ease: "linear" }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-[linear-gradient(90deg,#38BDF8,#2DD4BF)]"
        />
      )}
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[11px] font-semibold text-slate-300">
            OrganNest · Direct Marketplace
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5EEAD4]/30 bg-[#0F766E]/25 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#5EEAD4]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4]" />
          {activeTab.badge}
        </span>
      </div>

      {/* Tab Bar */}
      <div className="mt-3 grid grid-cols-4 gap-1.5 rounded-xl bg-white/[0.04] p-1">
        {PREVIEW_TABS.map((tab, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`relative flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold transition-colors ${
                isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="organNestHeroVisualTab"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#0F766E]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1">
                <OrganNestIcon name={tab.icon} size={13} />
                <span className="truncate">{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Panel Stage */}
      <div className="mt-3.5 min-h-[290px] rounded-xl border border-white/10 bg-[#0F1F38] p-4">
        <AnimatePresence mode="wait">
          {activeTab.id === "market" && (
            <motion.div
              key="market"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#5EEAD4]">
                  NEARBY REGISTERED FARMS · FRESH HARVEST
                </span>
                <span className="font-mono text-slate-400">Direct Farm Prices</span>
              </div>
              {PRODUCE_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0B172A] px-3.5 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F766E] text-white">
                      <OrganNestIcon name="eco" size={18} />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-bold text-white">
                        {item.name}
                      </div>
                      <div className="truncate text-[11px] text-slate-400">
                        {item.farm}
                      </div>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-mono text-[12.5px] font-bold text-[#5EEAD4]">
                      {item.price}
                    </div>
                    <div className="text-[10px] text-slate-400">{item.stock}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab.id === "farmer" && (
            <motion.div
              key="farmer"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0B172A] px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D4ED8] text-white">
                    <OrganNestIcon name="farm" size={17} />
                  </span>
                  <div>
                    <div className="text-[13px] font-bold text-white">
                      Green Valley Organics
                    </div>
                    <div className="text-[10.5px] text-slate-400">
                      Verified Farm Profile · Direct Seller
                    </div>
                  </div>
                </div>
                <span className="rounded-full bg-[#0F766E] px-2.5 py-0.5 text-[10px] font-bold text-white">
                  18 Active Listings
                </span>
              </div>

              <div className="space-y-2">
                {FARMER_ORDERS.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 text-[11.5px]"
                  >
                    <div className="min-w-0">
                      <div className="font-mono font-bold text-white">
                        {order.id} · <span className="font-sans font-semibold">{order.buyer}</span>
                      </div>
                      <div className="truncate text-[10.5px] text-slate-400">{order.items}</div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white ${
                        order.tone === "teal" ? "bg-[#0F766E]" : "bg-[#1D4ED8]"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab.id === "delivery" && (
            <motion.div
              key="delivery"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-2.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#5EEAD4]">
                  FARM-TO-HOME DIRECT DISPATCH
                </span>
                <span className="font-mono text-slate-400">Order #ORD-408</span>
              </div>
              <div className="space-y-2">
                {DELIVERY_STAGES.map((st) => (
                  <div
                    key={st.step}
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B172A] px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold text-white ${
                          st.done ? "bg-[#0F766E]" : "bg-[#1D4ED8]"
                        }`}
                      >
                        {st.step}
                      </span>
                      <span className="truncate text-[12px] text-slate-200">{st.label}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[10.5px] text-[#5EEAD4]">
                      {st.time}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab.id === "trace" && (
            <motion.div
              key="trace"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="space-y-3"
            >
              <div className="text-[11px] font-semibold text-[#5EEAD4]">
                TRANSPARENT AGRICULTURAL ECOSYSTEM
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { label: "Intermediaries", val: "Zero", sub: "100% direct farmer connection" },
                  { label: "Price Control", val: "Farmer-Set", sub: "Fair, transparent farm pricing" },
                  { label: "Origin Clarity", val: "Verified Farm", sub: "Know who grows your food" },
                  { label: "Fulfillment", val: "Farm-to-Home", sub: "Fresh direct delivery" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-white/10 bg-[#0B172A] p-3"
                  >
                    <div className="text-[10.5px] text-slate-400">{m.label}</div>
                    <div className="mt-1 font-display text-[17px] font-extrabold text-white">
                      {m.val}
                    </div>
                    <div className="mt-0.5 text-[10.5px] text-slate-400">{m.sub}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Telemetry Strip */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
        <span>Direct Farm-to-Consumer Marketplace</span>
        <span className="font-mono text-[#5EEAD4]">OrganNest · AIOM Group</span>
      </div>
    </div>
  );
}
