import { motion } from "motion/react";
import ViewInArIcon from "@mui/icons-material/ViewInAr";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ScrollReveal from "../animations/ScrollReveal";
import { assetUrl, enterpriseProducts } from "../../data/siteData";

export default function Products() {
  return (
    <section
      id="products"
      className="border-y border-[#E1E9F5] bg-[#F7FAFE] py-24 dark:border-[var(--border)] dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        <ScrollReveal className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E1E9F5] bg-white px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111827] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <ViewInArIcon
              sx={{ fontSize: 15, color: "#1D4ED8" }}
              aria-hidden="true"
            />
            <span>Enterprise Platforms</span>
          </div>
          <h2 className="font-display text-[clamp(32px,3.8vw,48px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            Enterprise{" "}
            <span className="bg-[linear-gradient(90deg,#1D4ED8,#0D9488)] bg-clip-text text-transparent">
              Platforms &amp; Suites
            </span>
          </h2>
          <p className="mt-3 text-[16px] leading-[1.65] text-[#4B5563] dark:text-[var(--text-muted)]">
            Purpose-built software products uniting smart campuses, airport
            biosecurity, and enterprise IT governance.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {enterpriseProducts.map((product, index) => (
            <ScrollReveal key={product.name} delay={index * 0.08}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E1E9F5] bg-white transition-colors hover:border-[#1D4ED8]/35 dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div
                  className={`flex h-36 items-center justify-center border-b border-[#E1E9F5] p-6 dark:border-slate-800 ${
                    product.logoOnDark
                      ? "bg-[linear-gradient(135deg,#0B2545_0%,#1D4ED8_100%)]"
                      : "bg-[#F4F8FD] dark:bg-slate-900"
                  }`}
                >
                  <img
                    src={assetUrl(product.logo)}
                    alt={`${product.name} Logo`}
                    width={220}
                    height={90}
                    loading="lazy"
                    decoding="async"
                    className="max-h-24 w-auto max-w-[200px] object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-[#111827] dark:text-[var(--text)]">
                    {product.name}
                  </h3>
                  <p
                    className="mt-0.5 text-xs font-semibold"
                    style={{ color: product.accent }}
                  >
                    {product.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563] dark:text-[var(--text-muted)]">
                    {product.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-[#111827] sm:text-sm dark:text-[var(--text-secondary)]">
                    {product.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircleIcon
                          sx={{ fontSize: 17, color: "#0F766E", mt: "1px" }}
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

        <ScrollReveal className="mt-8 flex items-start gap-3 rounded-[24px] border border-[#E1E9F5] bg-[#F4F8FD] p-4 text-xs text-[#4B5563] sm:text-sm dark:border-slate-800 dark:bg-slate-900/70 dark:text-[var(--text-secondary)]">
          <InfoOutlinedIcon
            sx={{ fontSize: 18, color: "#1D4ED8", mt: "1px" }}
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
