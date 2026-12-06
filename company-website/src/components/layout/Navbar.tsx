import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import {
  assetUrl,
  enterpriseProducts,
  navItems,
  serviceCards,
} from "../data/siteData";
import {
  useAppStore,
  type PageView,
  type ProductFilter,
} from "../store/useAppStore";

interface NavbarProps {
  onNavigate: (page: PageView, hash?: string) => void;
}

type MegaMenuKey = "services" | "products" | null;

export default function Navbar({ onNavigate }: NavbarProps) {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const page = useAppStore((s) => s.page);
  const activeSection = useAppStore((s) => s.activeSection);
  const setActiveSection = useAppStore((s) => s.setActiveSection);
  const setProductFilter = useAppStore((s) => s.setProductFilter);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", onClickOutside);

    if (page !== "home") {
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("mousedown", onClickOutside);
      };
    }

    const sectionEls = ["home", ...navItems.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    sectionEls.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
      observer.disconnect();
    };
  }, [page, setActiveSection]);

  function openDropdown(key: MegaMenuKey) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(key);
  }

  function scheduleCloseDropdown() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  }

  function handleNavClick(id: string, href: string, filter?: ProductFilter) {
    if (filter) setProductFilter(filter);
    setActiveSection(id);
    setOpenMenu(null);
    setMobileOpen(false);
    if (page !== "home") {
      onNavigate("home", href);
    } else if (href.startsWith("#")) {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleCloseDropdown}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "px-3 pt-2.5 sm:px-6 sm:pt-3" : "px-0 pt-0"
      }`}
    >
      {/* Yellow.ai-Inspired Enterprise AI Header:
          - Default (top of page): Logo at start (left), Nav centered, Controls on right
          - Scrolled: Compact floating glass pill with Logo smoothly gliding to dead-center */}
      <div
        className={`relative mx-auto grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-300 ${
          scrolled
            ? "liquid-glass-pill h-[60px] max-w-[1160px] rounded-full px-4 sm:px-6"
            : "liquid-glass-bar h-[72px] w-full px-5 sm:px-8 lg:px-12"
        }`}
      >
        {/* SLOT 1 (LEFT) */}
        <div className="flex items-center justify-start gap-1">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="liquid-glass-chip grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--text)] lg:hidden"
          >
            {mobileOpen ? (
              <CloseIcon sx={{ fontSize: 19 }} aria-hidden="true" />
            ) : (
              <MenuIcon sx={{ fontSize: 19 }} aria-hidden="true" />
            )}
          </button>

          {/* Default (top): AIOM Logo at Start (Left) on Desktop */}
          {!scrolled && (
            <motion.a
              layoutId="aiomBrandLogo"
              href="#home"
              title="AIOM Group â€” Home"
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("home", "#home");
              }}
              className="group hidden shrink-0 items-center gap-2.5 rounded-full py-1 pr-2 lg:inline-flex"
              aria-label="AIOM Group Home"
            >
              <span className="liquid-glass-chip grid h-9 w-9 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-3">
                <img
                  src={assetUrl("/Logo.png")}
                  alt="AIOM Logo"
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] object-contain"
                />
              </span>
              <span
                className="font-display text-[21px] font-black tracking-[0.09em]"
                aria-hidden="true"
              >
                <span className="logo-a">A</span>
                <span className="logo-i">I</span>
                <span className="logo-o">O</span>
                <span className="logo-m">M</span>
              </span>
            </motion.a>
          )}

          {/* Scrolled: Primary Links move to Left Wing */}
          {scrolled && (
            <nav
              className="hidden items-center gap-0.5 lg:flex"
              aria-label="Primary navigation"
            >
              <div
                onMouseEnter={() => openDropdown("services")}
                className="relative"
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "services"}
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === "services" ? null : "services"
                    )
                  }
                  className={`group relative inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                    openMenu === "services" ||
                    (page === "home" && activeSection === "services")
                      ? "text-[#1D4ED8] dark:text-sky-300"
                      : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                  }`}
                >
                  <span>Capabilities</span>
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 16 }}
                    className={`transition-transform duration-200 ${
                      openMenu === "services" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                onMouseEnter={() => openDropdown("products")}
                className="relative"
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "products"}
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === "products" ? null : "products"
                    )
                  }
                  className={`group relative inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                    openMenu === "products" ||
                    (page === "home" && activeSection === "products")
                      ? "text-[#1D4ED8] dark:text-sky-300"
                      : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                  }`}
                >
                  <span>Platforms</span>
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 16 }}
                    className={`transition-transform duration-200 ${
                      openMenu === "products" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <a
                href="#team"
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("team", "#team");
                }}
                className={`relative rounded-full px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                  page === "home" && activeSection === "team"
                    ? "text-[#1D4ED8] dark:text-sky-300"
                    : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                Leadership
              </a>
            </nav>
          )}
        </div>

        {/* SLOT 2 (CENTER):
            - Mobile: Logo always centered
            - Desktop Default (top): Primary Nav centered
            - Desktop Scrolled: AIOM Logo smoothly glides into Dead-Center */}
        <div className="flex items-center justify-center justify-self-center">
          {/* Mobile centered logo (always visible below lg) */}
          <a
            href="#home"
            title="AIOM Group â€” Home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home", "#home");
            }}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full px-2 py-1 lg:hidden"
            aria-label="AIOM Group Home"
          >
            <span className="liquid-glass-chip grid h-8 w-8 place-items-center rounded-xl">
              <img
                src={assetUrl("/Logo.png")}
                alt="AIOM Logo"
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
            </span>
            <span
              className="font-display text-[19px] font-black tracking-[0.09em]"
              aria-hidden="true"
            >
              <span className="logo-a">A</span>
              <span className="logo-i">I</span>
              <span className="logo-o">O</span>
              <span className="logo-m">M</span>
            </span>
          </a>

          {/* Desktop Top State: Centered Navigation Links */}
          {!scrolled && (
            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Primary navigation"
            >
              <div
                onMouseEnter={() => openDropdown("services")}
                className="relative"
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "services"}
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === "services" ? null : "services"
                    )
                  }
                  className={`group relative inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                    openMenu === "services" ||
                    (page === "home" && activeSection === "services")
                      ? "text-[#1D4ED8] dark:text-sky-300"
                      : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                  }`}
                >
                  <span>Capabilities</span>
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 16 }}
                    className={`transition-transform duration-200 ${
                      openMenu === "services" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                onMouseEnter={() => openDropdown("products")}
                className="relative"
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "products"}
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === "products" ? null : "products"
                    )
                  }
                  className={`group relative inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                    openMenu === "products" ||
                    (page === "home" && activeSection === "products")
                      ? "text-[#1D4ED8] dark:text-sky-300"
                      : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                  }`}
                >
                  <span>Platforms</span>
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 16 }}
                    className={`transition-transform duration-200 ${
                      openMenu === "products" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <a
                href="#team"
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("team", "#team");
                }}
                className={`relative rounded-full px-4 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                  page === "home" && activeSection === "team"
                    ? "text-[#1D4ED8] dark:text-sky-300"
                    : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                Leadership
              </a>

              <a
                href="#contact"
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("contact", "#contact");
                }}
                className={`relative rounded-full px-4 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                  page === "contact" || activeSection === "contact"
                    ? "text-[#1D4ED8] dark:text-sky-300"
                    : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                Contact
              </a>
            </nav>
          )}

          {/* Desktop Scrolled State: AIOM Logo Dead-Centered with Framer layoutId Glide */}
          {scrolled && (
            <motion.a
              layoutId="aiomBrandLogo"
              href="#home"
              title="AIOM Group â€” Home"
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("home", "#home");
              }}
              className="group hidden shrink-0 items-center justify-center gap-2.5 rounded-full px-3 py-1 lg:inline-flex"
              aria-label="AIOM Group Home"
            >
              <span className="liquid-glass-chip grid h-9 w-9 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-3">
                <img
                  src={assetUrl("/Logo.png")}
                  alt="AIOM Logo"
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] object-contain"
                />
              </span>
              <span
                className="font-display text-[21px] font-black tracking-[0.09em]"
                aria-hidden="true"
              >
                <span className="logo-a">A</span>
                <span className="logo-i">I</span>
                <span className="logo-o">O</span>
                <span className="logo-m">M</span>
              </span>
            </motion.a>
          )}
        </div>

        {/* SLOT 3 (RIGHT): Contact (when scrolled) + Theme Toggle + Book a Demo CTA */}
        <div className="flex items-center justify-end gap-2 sm:gap-2.5">
          {scrolled && (
            <a
              href="#contact"
              onMouseEnter={() => setOpenMenu(null)}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("contact", "#contact");
              }}
              className={`hidden rounded-full px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors lg:inline-flex ${
                page === "contact" || activeSection === "contact"
                  ? "text-[#1D4ED8] dark:text-sky-300"
                  : "text-[var(--text-secondary)] hover:text-[var(--text)]"
              }`}
            >
              Contact
            </a>
          )}

          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            aria-pressed={theme === "dark"}
            className="liquid-glass-chip grid h-9 w-9 cursor-pointer place-items-center rounded-full text-[var(--text-secondary)] transition-colors hover:text-[#1D4ED8]"
          >
            {theme === "dark" ? (
              <LightModeIcon
                sx={{ fontSize: 17, color: "#fbbf24" }}
                aria-hidden="true"
              />
            ) : (
              <DarkModeIcon sx={{ fontSize: 17 }} aria-hidden="true" />
            )}
          </motion.button>

          <motion.a
            href="#contact"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact", "#contact");
            }}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="shimmer-btn liquid-glass-cta group relative hidden min-h-[40px] items-center gap-1.5 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-5 text-[13.5px] font-semibold text-white transition-shadow sm:inline-flex"
          >
            <span className="relative z-10">Book a Demo</span>
            <span
              className="relative z-10 inline-flex h-[16px] w-[16px] items-center justify-center"
              aria-hidden="true"
            >
              <ChevronRightIcon
                sx={{ fontSize: 18 }}
                className="absolute transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-0"
              />
              <ArrowForwardIcon
                sx={{ fontSize: 15 }}
                className="absolute -translate-x-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </span>
          </motion.a>
        </div>
      </div>

      {/* Yellow.ai-Style Floating Multi-Column Mega-Menu Panel */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            key={openMenu}
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseEnter={() => openDropdown(openMenu)}
            onMouseLeave={scheduleCloseDropdown}
            className="liquid-glass-card relative mx-auto mt-2.5 hidden max-w-[920px] overflow-hidden rounded-3xl p-5 lg:block"
          >
            {openMenu === "services" ? (
              <div>
                <div className="mb-3 flex items-center justify-between px-2">
                  <span className="text-[11px] font-bold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Core AIOM Capabilities
                  </span>
                  <button
                    type="button"
                    onClick={() => handleNavClick("services", "#services")}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#1D4ED8] hover:underline dark:text-sky-400"
                  >
                    <span>Explore all capabilities</span>
                    <ArrowForwardIcon sx={{ fontSize: 14 }} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {serviceCards.map((service) => (
                    <a
                      key={service.id}
                      href="#services"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick("services", "#services");
                      }}
                      className="group flex items-center gap-3.5 rounded-2xl border border-transparent bg-[var(--bg-subtle)]/75 p-3.5 transition-all hover:border-[#1D4ED8]/25 hover:bg-white hover:shadow-sm dark:hover:bg-slate-800/80"
                    >
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--border)] bg-white p-1 shadow-2xs transition-transform duration-200 group-hover:scale-105 dark:bg-slate-900">
                        <img
                          src={assetUrl(service.robotImg)}
                          alt={service.title}
                          width={44}
                          height={44}
                          className="h-10 w-10 object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-bold text-[var(--text)]">
                            {service.title}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[var(--text-muted)]">
                          {service.subtitle}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-3 flex items-center justify-between px-2">
                  <span className="text-[11px] font-bold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Flagship AIOM Platforms
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleNavClick("products", "#products", "all")
                    }
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#1D4ED8] hover:underline dark:text-sky-400"
                  >
                    <span>View full platform suite</span>
                    <ArrowForwardIcon sx={{ fontSize: 14 }} />
                  </button>
                </div>

                <div className="grid grid-cols-[1.15fr_1fr] gap-4">
                  {/* Featured Healthcare Ecosystem Column */}
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("products", "#products", "healthcare");
                    }}
                    className="group flex flex-col justify-between rounded-2xl border border-emerald-500/20 bg-[linear-gradient(135deg,rgba(16,185,129,0.08)_0%,rgba(29,78,216,0.06)_100%)] p-4 transition-all hover:border-emerald-500/45 hover:shadow-sm"
                  >
                    <div>
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-300">
                        <LocalHospitalIcon sx={{ fontSize: 13 }} />
                        <span>Healthcare AI Ecosystem</span>
                      </div>
                      <h4 className="mt-2 font-display text-lg font-extrabold text-[var(--text)]">
                        PulseNeX &amp; MEDISYSâ„¢
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        Connected hospital OS, LATA insurance automation,
                        EasyDoc patient app, ClinicPro, MediVault &amp;
                        InsightHealth.
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 transition-transform group-hover:translate-x-0.5 dark:text-emerald-300">
                      <span>Explore PulseNeX</span>
                      <ArrowForwardIcon sx={{ fontSize: 14 }} />
                    </span>
                  </a>

                  {/* Enterprise Products Column */}
                  <div className="flex flex-col gap-2">
                    {enterpriseProducts.map((prod) => (
                      <a
                        key={prod.name}
                        href="#products"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(
                            "products",
                            "#products",
                            "enterprise"
                          );
                        }}
                        className="group flex items-center gap-3 rounded-2xl border border-transparent bg-[var(--bg-subtle)]/75 p-2.5 transition-all hover:border-[#1D4ED8]/25 hover:bg-white hover:shadow-xs dark:hover:bg-slate-800/80"
                      >
                        <div
                          className={`grid h-10 w-16 shrink-0 place-items-center rounded-xl px-2 ${
                            prod.logoOnDark
                              ? "bg-[#0d3b66]"
                              : "border border-[var(--border)] bg-white"
                          }`}
                        >
                          <img
                            src={assetUrl(prod.logo)}
                            alt={prod.name}
                            width={52}
                            height={24}
                            className="max-h-6 w-auto object-contain"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-display text-sm font-bold text-[var(--text)]">
                            {prod.name}
                          </div>
                          <p className="truncate text-[11.5px] text-[var(--text-muted)]">
                            {prod.tagline}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-sm lg:hidden"
            />
            <motion.nav
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              aria-label="Mobile navigation"
              className="liquid-glass-card relative z-50 mx-3 mt-2.5 flex flex-col gap-1 rounded-3xl p-3.5 sm:mx-6 lg:hidden"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id, item.href);
                    }}
                    className={`rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[var(--primary-soft)] text-[#1D4ED8] dark:text-sky-300"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("contact", "#contact");
                }}
                className="group mt-2 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-5 text-sm font-semibold text-white shadow-md"
              >
                <span>Book a Demo</span>
                <span
                  className="relative inline-flex h-[16px] w-[16px] items-center justify-center"
                  aria-hidden="true"
                >
                  <ChevronRightIcon
                    sx={{ fontSize: 18 }}
                    className="absolute transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-0"
                  />
                  <ArrowForwardIcon
                    sx={{ fontSize: 16 }}
                    className="absolute -translate-x-1.5 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </span>
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
