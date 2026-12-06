import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import ScrollReveal from "../animations/ScrollReveal";
import {
  assetUrl,
  enterpriseProducts,
  medisysDomains,
  pulsenexModules,
  pulsenexStandards,
} from "../../data/siteData";
import { useAppStore, type ProductFilter } from "../../store/useAppStore";
import { playClickSound } from "../../lib/sound";

const tabs: { key: ProductFilter; label: string }[] = [
  { key: "all", label: "All Products" },
  { key: "healthcare", label: "PulseNeX Healthcare" },
  { key: "enterprise", label: "Campus-X, BIOGATE & NexDrift" },
];

export default function Products() {
  const filter = useAppStore((s) => s.productFilter);
  const setFilter = useAppStore((s) => s.setProductFilter);
  const soundEnabled = useAppStore((s) => s.soundEnabled);
  const [showDomains, setShowDomains] = useState(false);

  const showHealthcare = filter === "all" || filter === "healthcare";
  const showEnterprise = filter === "all" || filter === "enterprise";

  return (
    <section
      id="products"
      className="border-y border-[var(--border)] bg-[var(--bg-subtle)] py-16 lg:py-22"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6">
        <ScrollReveal className="mx-auto mb-8 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-[var(--primary-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563eb] dark:text-blue-300">
            <ViewInArIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            <span>Flagship Platforms</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--text)] sm:text-4xl lg:text-[2.65rem]">
            Flagship{" "}
            <span className="gradient-text-accent">Platforms &amp; Suites</span>
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            Purpose-built software products uniting digital healthcare, smart
            campuses, airport biosecurity, and enterprise IT governance.
          </p>
        </ScrollReveal>

        <div
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter products"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(tab.key);
                  playClickSound(soundEnabled);
                }}
                className={`relative cursor-pointer rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "border-transparent text-white"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#2563eb] hover:text-[#2563eb]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="productTabPill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[linear-gradient(135deg,#2563eb_0%,#7c3aed_100%)] shadow-[var(--shadow-glow)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {showHealthcare && (
          <ScrollReveal className="luxury-glass mb-10 overflow-hidden rounded-[32px]">
            <div className="grid items-center gap-8 border-b border-[var(--border)] p-6 sm:p-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2563eb] dark:text-blue-300">
                  <MonitorHeartIcon sx={{ fontSize: 15 }} aria-hidden="true" />
                  Flagship Health Eco System
                </span>
                <h3 className="text-2xl font-extrabold text-[var(--text)] sm:text-3xl">
                  PulseNeX Healthcare Operating Platform
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  Connects hospitals, clinics, diagnostics, pharmacies, insurers,
                  and patients into one continuous digital care journey &mdash;
                  built to eliminate silos and fragmented workflows.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {pulsenexStandards.map((std) => (
                    <span
                      key={std}
                      className="rounded-full border border-emerald-500/25 bg-[var(--emerald-soft)] px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-[var(--border)] shadow-[var(--shadow-md)]">
                  <img
                    src={assetUrl("/images/3d/pulsenex-ecosystem.jpg")}
                    alt="PulseNeX Connected Healthcare Ecosystem 3D Visualization"
                    width={720}
                    height={405}
                    loading="lazy"
                    decoding="async"
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-3 -left-3 hidden items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-2.5 pr-4 shadow-[var(--shadow-md)] backdrop-blur-md sm:flex">
                  <img
                    src={assetUrl("/images/care-team.png")}
                    alt="Connected Care Team"
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="h-11 w-11 rounded-xl object-cover"
                  />
                  <div>
                    <div className="text-xs font-bold text-[var(--text)]">
                      6 Integrated Modules
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      Registration to Discharge
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pulsenexModules.map((mod) => (
                  <motion.div
                    key={mod.name}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5 transition-colors hover:border-[#2563eb]"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <h4 className="text-base font-bold text-[var(--text)]">
                        {mod.name}
                      </h4>
                      <span className="rounded-full bg-[var(--primary-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[#2563eb] dark:text-blue-300">
                        {mod.tag}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                      {mod.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setShowDomains((prev) => !prev);
                    playClickSound(soundEnabled);
                  }}
                  aria-expanded={showDomains}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 text-xs font-bold text-[var(--text)] transition-colors hover:border-[#2563eb] hover:text-[#2563eb]"
                >
                  <LocalHospitalIcon
                    sx={{ fontSize: 17, color: "#06b6d4" }}
                    aria-hidden="true"
                  />
                  <span>
                    {showDomains
                      ? "Hide MEDISYS™ 16 Hospital Functional Domains"
                      : "Explore All 16 MEDISYS™ Hospital Functional Domains"}
                  </span>
                  <ExpandMoreIcon
                    sx={{ fontSize: 18 }}
                    className={`transition-transform duration-200 ${
                      showDomains ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {showDomains && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                        {medisysDomains.map((domain) => (
                          <div
                            key={domain}
                            className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)]"
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]"
                              aria-hidden="true"
                            />
                            <span>{domain}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </ScrollReveal>
        )}

        {showEnterprise && (
          <div className="grid gap-6 md:grid-cols-3">
            {enterpriseProducts.map((product, index) => (
              <ScrollReveal key={product.name} delay={index * 0.08}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="luxury-glass flex h-full flex-col overflow-hidden rounded-[28px] transition-all hover:border-blue-600/35 hover:shadow-[var(--shadow-lg)]"
                >
                  <div
                    className={`flex h-36 items-center justify-center border-b border-[var(--border)] p-6 ${
                      product.logoOnDark
                        ? "bg-[linear-gradient(135deg,#0f172a_0%,#1e3a8a_100%)]"
                        : "bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.06),transparent_72%)]"
                    }`}
                  >
                    <img
                      src={assetUrl(product.logo)}
                      alt={`${product.name} Logo`}
                      width={220}
                      height={90}
                      loading="lazy"
                      decoding="async"
                      className="max-h-24 w-auto max-w-[200px] object-contain drop-shadow-sm"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold text-[var(--text)]">
                      {product.name}
                    </h3>
                    <p
                      className="mt-0.5 text-xs font-semibold"
                      style={{ color: product.accent }}
                    >
                      {product.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {product.summary}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-[var(--text-secondary)] sm:text-sm">
                      {product.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircleIcon
                            sx={{ fontSize: 17, color: "#2563eb", mt: "1px" }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              </ScrollReveal>
            ))}
          </div>
        )}

        <ScrollReveal className="mt-8 flex items-start gap-3 rounded-2xl border border-blue-600/15 bg-[var(--primary-soft)] p-4 text-xs text-[var(--text-secondary)] sm:text-sm">
          <InfoOutlinedIcon
            sx={{ fontSize: 18, color: "#2563eb", mt: "1px" }}
            aria-hidden="true"
          />
          <p>
            <strong>PDF Scope Note:</strong> AI features provide clinical and
            operational decision support. Pricing, uptime SLAs, and final
            integration scopes are not listed in the source PDFs and are
            confirmed during technical discovery.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
