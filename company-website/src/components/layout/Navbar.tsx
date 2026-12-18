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
import { HoverArrow } from "../ui/HoverArrow";
import { Icon3D, type Icon3DName } from "../ui/Icon3D";
import {
  assetUrl,
  enterpriseProducts,
  navItems,
  rdLabsItems,
} from "../data/siteData";
import { serviceCatalog } from "../../Services/serviceCatalog";
import {
  useAppStore,
  type PageView,
  type ProductFilter,
  type ServiceId,
} from "../store/useAppStore";

interface NavbarProps {
  onNavigate: (page: PageView, hash?: string) => void;
}

type MegaMenuKey = "services" | "products" | "rd" | null;

const PRODUCT_FALLBACK_ICON: Record<string, Icon3DName> = {
  "Campus-X": "education",
  BIOGATE: "shield",
  NexDrift: "code",
  ClinicPro: "hospital",
  OrganNest: "network",
  Organest: "network",
  Emplos: "agent",
};

function ProductThumb({
  logo,
  name,
  logoOnDark,
  accent,
}: {
  logo?: string;
  name: string;
  logoOnDark?: boolean;
  accent?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) {
    return (
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-[8px] border border-[#CBD5E1]/70 bg-[#F8FBFF] dark:border-slate-700 dark:bg-slate-800">
        <Icon3D
          name={PRODUCT_FALLBACK_ICON[name] ?? "code"}
          size={32}
          bgGradient={accent}
        />
      </div>
    );
  }

  return (
    <div
      className={`grid h-11 w-14 shrink-0 place-items-center overflow-hidden rounded-[8px] px-1.5 py-1 transition-transform duration-200 group-hover:scale-[1.03] ${
        logoOnDark
          ? "border border-slate-800 bg-[#050810] shadow-xs"
          : "border border-[#CBD5E1]/75 bg-white shadow-2xs"
      }`}
    >
      <img
        src={assetUrl(logo)}
        alt={name}
        width={52}
        height={28}
        onError={() => setFailed(true)}
        className="max-h-6 w-auto max-w-full object-contain"
      />
    </div>
  );
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const page = useAppStore((s) => s.page);
  const activeSection = useAppStore((s) => s.activeSection);
  const setActiveSection = useAppStore((s) => s.setActiveSection);
  const setProductFilter = useAppStore((s) => s.setProductFilter);
  const setSelectedServiceId = useAppStore((s) => s.setSelectedServiceId);
  const servicesSubNavActive = useAppStore((s) => s.servicesSubNavActive);

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobilePlatformsOpen, setMobilePlatformsOpen] = useState(false);
  const [mobileRdOpen, setMobileRdOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const closeTimerRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const servicesOpenedByHoverRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.getElementById("services-mega-menu")?.contains(document.activeElement)) {
          servicesTriggerRef.current?.focus();
        }
        setOpenMenu(null);
        setMobileOpen(false);
        setMobileServicesOpen(false);
        setMobilePlatformsOpen(false);
        setMobileRdOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setMobileServicesOpen(false);
        setMobilePlatformsOpen(false);
        setMobileRdOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);

    if (page !== "home") {
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("mousedown", onClickOutside);
        if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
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
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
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
      if (!document.getElementById("services-mega-menu")?.contains(document.activeElement)) {
        setOpenMenu(null);
      }
      closeTimerRef.current = null;
    }, 150);
  }

  function hoverServices() {
    if (openMenu !== "services") servicesOpenedByHoverRef.current = true;
    openDropdown("services");
  }

  function toggleServices(fromPointer: boolean) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (fromPointer && servicesOpenedByHoverRef.current && openMenu === "services") {
      servicesOpenedByHoverRef.current = false;
      return;
    }
    servicesOpenedByHoverRef.current = false;
    setOpenMenu((prev) => (prev === "services" ? null : "services"));
  }

  function handleNavClick(id: string, href: string, filter?: ProductFilter) {
    if (filter) setProductFilter(filter);
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobilePlatformsOpen(false);
    setMobileRdOpen(false);
    if (id === "campusx" || href === "/platform/campus-x" || href === "/platform/campusx") {
      onNavigate("campusx");
      return;
    }
    if (id === "emplos" || href === "/platform/emplos") {
      onNavigate("emplos");
      return;
    }
    if (id === "biogate" || href === "/platform/biogate") {
      onNavigate("biogate");
      return;
    }
    if (id === "organnest" || href === "/platform/organnest") {
      onNavigate("organnest");
      return;
    }
    if (id === "nexdrift" || href === "/platform/nexdrift") {
      onNavigate("nexdrift");
      return;
    }
    if (id === "clinicpro" || href === "/platform/clinicpro") {
      onNavigate("clinicpro");
      return;
    }
    if (id === "medisys" || href === "/platform/medisys") {
      onNavigate("medisys");
      return;
    }
    if (id === "services" || href === "/services") {
      onNavigate("services");
      return;
    }
    if (id === "about" || href === "/about") {
      onNavigate("about");
      return;
    }
    if (id === "leadership" || href === "/leadership") {
      onNavigate("leadership");
      return;
    }
    if (id === "contact" || href === "/contact") {
      onNavigate("contact");
      return;
    }
    if (id === "home") {
      onNavigate("home");
      return;
    }
    setActiveSection(id);
    if (page !== "home") {
      onNavigate("home", href.startsWith("#") ? href : undefined);
    } else if (href.startsWith("#")) {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleServiceSelect(serviceId: ServiceId) {
    setSelectedServiceId(serviceId);
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileRdOpen(false);
    onNavigate("services", `#service-${serviceId}`);
  }

  const hideForPageSubNav = page !== "home" && servicesSubNavActive;

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleCloseDropdown}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null);
      }}
      aria-hidden={hideForPageSubNav}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        hideForPageSubNav
          ? "pointer-events-none -translate-y-full opacity-0"
          : scrolled
            ? "px-3 pt-2.5 sm:px-6 sm:pt-3"
            : "px-0 pt-0"
      }`}
    >
      <div
        className={`relative mx-auto grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-300 ${
          scrolled
            ? "h-[60px] max-w-fit rounded-full border border-[#E1E9F5]/90 bg-white/95 px-4 shadow-[0_10px_30px_-18px_rgba(15,23,42,0.42)] ring-1 ring-black/[0.025] backdrop-blur-xl sm:px-6 dark:border-slate-700/80 dark:bg-slate-900/95 dark:ring-white/[0.04]"
            : "liquid-glass-bar h-[72px] w-full px-5 sm:px-8 lg:px-12"
        }`}
      >
        
        <div className="flex items-center justify-start gap-1">
          <button
            type="button"
            onClick={() =>
              setMobileOpen((prev) => {
                if (prev) {
                  setMobileServicesOpen(false);
                  setMobilePlatformsOpen(false);
                }
                return !prev;
              })
            }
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

          {!scrolled && (
            <motion.a
              layoutId="aiomBrandLogo"
              href="#home"
              title="AIOM Group — Home"
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("home", "#home");
              }}
              className="group hidden shrink-0 items-center gap-0.5 rounded-full py-1 pr-2 lg:inline-flex"
              aria-label="AIOM Group Home"
            >
              <span className="grid h-8 w-7 place-items-center transition-transform duration-300 group-hover:-rotate-3">
                <img
                  src={assetUrl("/Logo.png")}
                  alt="AIOM Logo"
                  width={24}
                  height={24}
                  className="h-[23px] w-[23px] object-contain"
                />
              </span>
              <span
                className="-ml-0.5 font-display text-[21px] font-bold tracking-[0.05em]"
                aria-hidden="true"
              >
                <span className="logo-i">I</span>
                <span className="logo-o">O</span>
                <span className="logo-m">M</span>
              </span>
            </motion.a>
          )}

          {scrolled && (
            <nav
              className="hidden items-center gap-0.5 lg:flex"
              aria-label="Services, Platforms, and Leadership navigation"
            >
              <div
                onMouseEnter={hoverServices}
                className={`relative inline-flex items-center rounded-full transition-colors ${
                  openMenu === "services" ||
                  page === "services" ||
                  (page === "home" && activeSection === "services")
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                <a
                  href={assetUrl("/services")}
                  onClick={(e) => {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    handleNavClick("services", "/services");
                  }}
                  className="cursor-pointer rounded-l-full py-2 pl-3.5 pr-1 text-[13.5px] font-semibold whitespace-nowrap transition-colors"
                >
                  Services
                </a>
                <button
                  ref={servicesTriggerRef}
                  type="button"
                  aria-label="Toggle Services menu"
                  aria-expanded={openMenu === "services"}
                  aria-controls={openMenu === "services" ? "services-mega-menu" : undefined}
                  onClick={(e) => toggleServices(e.detail > 0)}
                  className="inline-flex cursor-pointer items-center justify-center rounded-r-full py-2 pl-0.5 pr-2.5 transition-colors hover:bg-[#1D4ED8]/10 dark:hover:bg-sky-400/15"
                >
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
                className={`relative inline-flex items-center rounded-full transition-colors ${
                  openMenu === "products" ||
                  page === "medisys" ||
                  page === "clinicpro" ||
                  page === "nexdrift" ||
                  page === "organnest" ||
                  page === "biogate" ||
                  page === "campusx" ||
                  page === "emplos" ||
                  (page === "home" && activeSection === "products")
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                <a
                  href="#products"
                  onClick={(e) => {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    handleNavClick("products", "#products", "all");
                  }}
                  className="cursor-pointer rounded-l-full py-2 pl-3.5 pr-1 text-[13.5px] font-semibold whitespace-nowrap transition-colors"
                >
                  Platforms
                </a>
                <button
                  type="button"
                  aria-label="Toggle Platforms menu"
                  aria-expanded={openMenu === "products"}
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === "products" ? null : "products"
                    )
                  }
                  className="inline-flex cursor-pointer items-center justify-center rounded-r-full py-2 pl-0.5 pr-2.5 transition-colors hover:bg-[#1D4ED8]/10 dark:hover:bg-sky-400/15"
                >
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 16 }}
                    className={`transition-transform duration-200 ${
                      openMenu === "products" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                onMouseEnter={() => openDropdown("rd")}
                className="relative"
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "rd"}
                  onClick={() =>
                    setOpenMenu((prev) => (prev === "rd" ? null : "rd"))
                  }
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                    openMenu === "rd"
                      ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                      : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                  }`}
                >
                  <span>R&amp;D Labs</span>
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 16 }}
                    className={`transition-transform duration-200 ${
                      openMenu === "rd" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <a
                href="/leadership"
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("leadership", "/leadership");
                }}
                className={`rounded-full px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                  page === "leadership"
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                Leadership
              </a>
            </nav>
          )}
        </div>

        
        <div className="flex items-center justify-center justify-self-center">
          <a
            href="#home"
            title="AIOM Group — Home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home", "#home");
            }}
            className="group inline-flex shrink-0 items-center gap-0.5 rounded-full px-2 py-1 lg:hidden"
            aria-label="AIOM Group Home"
          >
            <span className="grid h-7 w-6 place-items-center">
              <img
                src={assetUrl("/Logo.png")}
                alt="AIOM Logo"
                width={21}
                height={21}
                className="h-[21px] w-[21px] object-contain"
              />
            </span>
            <span
              className="-ml-0.5 font-display text-[19px] font-bold tracking-[0.05em]"
              aria-hidden="true"
            >
              <span className="logo-i">I</span>
              <span className="logo-o">O</span>
              <span className="logo-m">M</span>
            </span>
          </a>

          {!scrolled && (
            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Primary navigation"
            >
              <div
                onMouseEnter={hoverServices}
                className={`relative inline-flex items-center rounded-full transition-colors ${
                  openMenu === "services" ||
                  page === "services" ||
                  (page === "home" && activeSection === "services")
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                <a
                  href={assetUrl("/services")}
                  onClick={(e) => {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    handleNavClick("services", "/services");
                  }}
                  className="cursor-pointer rounded-l-full py-2 pl-4 pr-1 text-[14px] font-semibold whitespace-nowrap transition-colors"
                >
                  Services
                </a>
                <button
                  ref={servicesTriggerRef}
                  type="button"
                  aria-label="Toggle Services menu"
                  aria-expanded={openMenu === "services"}
                  aria-controls={openMenu === "services" ? "services-mega-menu" : undefined}
                  onClick={(e) => toggleServices(e.detail > 0)}
                  className="inline-flex cursor-pointer items-center justify-center rounded-r-full py-2 pl-0.5 pr-3 transition-colors hover:bg-[#1D4ED8]/10 dark:hover:bg-sky-400/15"
                >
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
                className={`relative inline-flex items-center rounded-full transition-colors ${
                  openMenu === "products" ||
                  page === "medisys" ||
                  page === "clinicpro" ||
                  page === "nexdrift" ||
                  page === "organnest" ||
                  page === "biogate" ||
                  page === "campusx" ||
                  page === "emplos" ||
                  (page === "home" && activeSection === "products")
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                <a
                  href="#products"
                  onClick={(e) => {
                    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    e.preventDefault();
                    handleNavClick("products", "#products", "all");
                  }}
                  className="cursor-pointer rounded-l-full py-2 pl-4 pr-1 text-[14px] font-semibold whitespace-nowrap transition-colors"
                >
                  Platforms
                </a>
                <button
                  type="button"
                  aria-label="Toggle Platforms menu"
                  aria-expanded={openMenu === "products"}
                  onClick={() =>
                    setOpenMenu((prev) =>
                      prev === "products" ? null : "products"
                    )
                  }
                  className="inline-flex cursor-pointer items-center justify-center rounded-r-full py-2 pl-0.5 pr-3 transition-colors hover:bg-[#1D4ED8]/10 dark:hover:bg-sky-400/15"
                >
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 16 }}
                    className={`transition-transform duration-200 ${
                      openMenu === "products" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div
                onMouseEnter={() => openDropdown("rd")}
                className="relative"
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "rd"}
                  onClick={() =>
                    setOpenMenu((prev) => (prev === "rd" ? null : "rd"))
                  }
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                    openMenu === "rd"
                      ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                      : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                  }`}
                >
                  <span>R&amp;D Labs</span>
                  <KeyboardArrowDownIcon
                    sx={{ fontSize: 16 }}
                    className={`transition-transform duration-200 ${
                      openMenu === "rd" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <a
                href="/leadership"
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("leadership", "/leadership");
                }}
                className={`rounded-full px-4 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                  page === "leadership"
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                Leadership
              </a>

              <a
                href="/about"
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("about", "/about");
                }}
                className={`relative rounded-full px-4 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                  page === "about"
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                About Us
              </a>

              <a
                href="/contact"
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("contact", "/contact");
                }}
                className={`relative rounded-full px-4 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                  page === "contact"
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                Contact
              </a>
            </nav>
          )}

          {scrolled && (
            <motion.a
              layoutId="aiomBrandLogo"
              href="#home"
              title="AIOM Group — Home"
              whileHover={{ scale: 1.035 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("home", "#home");
              }}
              className="group hidden shrink-0 items-center justify-center gap-0.5 rounded-full px-3 py-1 lg:inline-flex"
              aria-label="AIOM Group Home"
            >
              <span className="grid h-8 w-7 place-items-center transition-transform duration-300 group-hover:-rotate-3">
                <img
                  src={assetUrl("/Logo.png")}
                  alt="AIOM Logo"
                  width={24}
                  height={24}
                  className="h-[23px] w-[23px] object-contain"
                />
              </span>
              <span
                className="-ml-0.5 font-display text-[21px] font-bold tracking-[0.05em]"
                aria-hidden="true"
              >
                <span className="logo-i">I</span>
                <span className="logo-o">O</span>
                <span className="logo-m">M</span>
              </span>
            </motion.a>
          )}
        </div>

        
        <div className="flex items-center justify-end gap-2 sm:gap-2.5">
          {scrolled && (
            <div className="hidden items-center gap-0.5 lg:flex">
              <a
                href="/about"
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("about", "/about");
                }}
                className={`rounded-full px-3 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                  page === "about"
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                About Us
              </a>
              <a
                href="/contact"
                onMouseEnter={() => setOpenMenu(null)}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("contact", "/contact");
                }}
                className={`rounded-full px-3 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
                  page === "contact"
                    ? "bg-[#1D4ED8]/8 text-[#1D4ED8] dark:bg-sky-400/12 dark:text-sky-300"
                    : "text-[#0F172A] hover:bg-[#1D4ED8]/6 hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:bg-slate-800/70 dark:hover:text-sky-300"
                }`}
              >
                Contact
              </a>
            </div>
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
            href="/contact"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("contact", "/contact");
            }}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="shimmer-btn liquid-glass-cta group relative hidden min-h-[36px] max-w-[112px] items-center justify-center gap-1 overflow-hidden rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-2.5 text-[11.5px] font-semibold whitespace-nowrap text-white transition-shadow sm:inline-flex lg:min-h-[40px] lg:max-w-none lg:px-5 lg:text-[13.5px]"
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

      
      <AnimatePresence mode="wait" initial={false}>
        {openMenu && (
          <motion.div
            key={openMenu}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            onMouseEnter={() => openDropdown(openMenu)}
            onMouseLeave={scheduleCloseDropdown}
            className={`relative mx-auto mt-2.5 hidden max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-[18px] border border-[#E1E9F5]/90 bg-white/95 shadow-[0_26px_64px_-16px_rgba(15,23,42,0.22)] ring-1 ring-black/[0.025] backdrop-blur-xl lg:block dark:border-slate-700/80 dark:bg-slate-900/95 dark:ring-white/[0.04] ${
              openMenu === "services" ? "p-0" : "p-5"
            } ${
              openMenu === "rd" ? "max-w-[540px]" : "max-w-[1060px]"
            }`}
          >
            {openMenu === "services" ? (
              <div id="services-mega-menu" aria-label="Services">
                <div className="flex items-center justify-between gap-6 border-b border-[#E2EAF5] bg-[linear-gradient(115deg,#F0F6FF_0%,#F7FBFC_65%,#EFFAF7_100%)] px-7 py-5 dark:border-slate-700/80 dark:bg-none dark:bg-slate-800/60">
                  <div>
                    <h2 className="font-display text-[20px] font-bold tracking-[-0.025em] text-[#0F172A] dark:text-white">
                      Ideas to impact, together.
                    </h2>
                  </div>
                  <a
                    href={assetUrl("/services")}
                    onClick={(e) => {
                      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                      e.preventDefault();
                      handleNavClick("services", "/services");
                    }}
                    className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#BFCFE7] bg-white px-4 py-2.5 text-[12px] font-bold text-[#1D4ED8] shadow-sm transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:border-slate-600 dark:bg-slate-800 dark:text-sky-300 dark:hover:border-sky-400"
                  >
                    Explore all services
                    <HoverArrow size={14} />
                  </a>
                </div>
                <div className="grid grid-cols-3 gap-2 p-4">
                  {serviceCatalog.map((service) => (
                      <a
                        key={service.id}
                        href={assetUrl(`/services#service-${service.id}`)}
                        onClick={(e) => {
                          if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                          e.preventDefault();
                          e.stopPropagation();
                          handleServiceSelect(service.id);
                        }}
                        className="group relative flex min-h-[96px] min-w-0 items-start gap-3 rounded-xl border border-transparent p-4 transition-all duration-200 hover:border-[#D8E5F6] hover:bg-[#F5F9FF] hover:shadow-[0_8px_24px_-16px_rgba(37,99,235,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:hover:border-slate-700 dark:hover:bg-slate-800"
                      >
                        <Icon3D
                          name={service.icon}
                          size={40}
                          bgGradient={service.color}
                          flat
                        />
                        <div className="min-w-0 flex-1 pt-0.5">
                          <div className="font-display text-[13px] font-bold leading-snug text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] dark:text-white dark:group-hover:text-sky-300">
                            {service.title}
                          </div>
                          <p className="mt-1.5 text-[11.5px] leading-snug text-[#64748B] dark:text-slate-400">
                            {service.bullets[0]}
                          </p>
                        </div>
                        <HoverArrow
                          size={14}
                          className="mt-1 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#1D4ED8] dark:group-hover:text-sky-300"
                        />
                      </a>
                  ))}
                </div>
              </div>
            ) : openMenu === "rd" ? (
              <div className="grid grid-cols-1 gap-2.5">
                {rdLabsItems.map((lab) => (
                  <a
                    key={lab.id}
                    href={assetUrl(`/services#service-${lab.serviceId}`)}
                    onClick={(e) => {
                      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                      e.preventDefault();
                      e.stopPropagation();
                      handleServiceSelect(lab.serviceId);
                    }}
                    className="group relative block min-w-0 overflow-hidden rounded-xl border border-[#DBE7F5] bg-[linear-gradient(115deg,#F0F6FF_0%,#F8FBFF_60%,#EFFAF7_100%)] p-5 transition-all duration-200 hover:border-[#93B4EA] hover:shadow-[0_12px_30px_-20px_rgba(37,99,235,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:border-slate-700 dark:bg-none dark:bg-slate-800/70 dark:hover:border-sky-400/50"
                  >
                    <div className="flex items-start gap-4">
                      <Icon3D name={lab.icon} size={44} flat />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-[15px] font-bold leading-snug text-[#0F172A] dark:text-white">
                            {lab.title}
                          </span>
                          <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#1D4ED8] ring-1 ring-[#D8E5F8] dark:bg-slate-900 dark:text-sky-300 dark:ring-slate-700">
                            {lab.badge}
                          </span>
                        </div>
                        <p className="mt-2 text-[12px] leading-relaxed text-[#52647B] dark:text-slate-300">
                          {lab.desc}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#D8E5F5] pt-3 dark:border-slate-700">
                      <span className="text-[11.5px] font-bold text-[#1D4ED8] dark:text-sky-300">
                        Explore related service
                      </span>
                      <HoverArrow size={14} />
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-[0.82fr_1.35fr] items-stretch gap-4">
                  
                  <a
                    href={assetUrl("/platform/medisys")}
                    onClick={(e) => {
                      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                      e.preventDefault();
                      handleNavClick("medisys", "/platform/medisys");
                    }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[8px] border border-emerald-500/25 bg-[linear-gradient(145deg,#0B2545_0%,#0F3D5E_52%,#0F766E_100%)] p-5 text-white shadow-lg transition-all hover:-translate-y-0.5 hover:border-teal-300/50 hover:shadow-xl"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#5EEAD4]/20 blur-2xl"
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#5EEAD4] uppercase backdrop-blur-sm">
                          <LocalHospitalIcon sx={{ fontSize: 13 }} />
                          <span>Healthcare AI Ecosystem</span>
                        </div>
                        <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-slate-100">
                          HL7 · FHIR · HIPAA
                        </span>
                      </div>

                      <h4 className="mt-3.5 font-display text-[21px] font-bold tracking-[-0.02em] text-white">
                       MEDISYS
                      </h4>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-200">
                        AI-powered connected hospital OS uniting clinical workflows,
                        automated insurance claims, patient apps, and analytics.
                      </p>

                      
                      <div className="mt-4 grid grid-cols-3 gap-1.5">
                        {[
                          "MEDISYS HMS",
                          "EasyDoc EMR",
                          "LATA Connect",
                          "MediVault",
                          "InsightHealth",
                          "ClinicPro",
                        ].map((app) => (
                          <div
                            key={app}
                            className="flex items-center gap-1.5 rounded-[4px] border border-white/12 bg-white/8 px-2.5 py-1.5 text-[11px] font-semibold text-white/95 backdrop-blur-xs"
                          >
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5EEAD4]"
                              aria-hidden="true"
                            />
                            <span className="truncate">{app}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/15 pt-3.5">
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#5EEAD4]">
                        <span>Explore PulseNeX Ecosystem</span>
                        <HoverArrow size={15} />
                      </span>
                      <span className="text-[11px] font-semibold text-slate-300">
                        ABHA Ready
                      </span>
                    </div>
                  </a>

                  
                  <div className="grid grid-cols-2 gap-2">
                    {enterpriseProducts.map((prod) => {
                      const domainBadge = prod.domainBadge ?? "Enterprise";
                      const lowerName = prod.name.toLowerCase();
                      const productPage =
                        lowerName === "clinicpro" ? "clinicpro"
                          : lowerName === "nexdrift" ? "nexdrift"
                            : lowerName === "organnest" || lowerName === "organest" ? "organnest"
                              : lowerName === "biogate" ? "biogate"
                                : lowerName === "campus-x" || lowerName === "campusx" ? "campusx"
                                  : lowerName === "emplos" || lowerName === "emplos™" ? "emplos"
                                    : undefined;
                      const cardClassName = "flex min-h-[96px] min-w-0 items-start gap-3 rounded-xl border border-transparent p-4";
                      const cardContent = (
                        <>
                          <ProductThumb
                            logo={prod.logo}
                            name={prod.name}
                            logoOnDark={prod.logoOnDark}
                            accent={prod.accent}
                          />

                          <div className="min-w-0 flex-1 pt-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-display text-[13px] font-bold leading-snug text-[#0F172A] dark:text-white">
                                {prod.name}
                              </span>
                              <span
                                className="rounded-full px-2 py-0.5 text-[9.5px] font-bold"
                                style={{
                                  backgroundColor: `${prod.accent}15`,
                                  color: prod.accent,
                                }}
                              >
                                {domainBadge}
                              </span>
                            </div>
                            <p className="mt-1.5 text-[11.5px] leading-snug text-[#64748B] dark:text-slate-400">
                              {prod.tagline}
                            </p>
                          </div>
                          {productPage && (
                            <HoverArrow
                              size={14}
                              className="mt-1 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#1D4ED8] dark:group-hover:text-sky-300"
                            />
                          )}
                        </>
                      );
                      if (!productPage) {
                        return (
                          <div key={prod.name} className={cardClassName}>
                            {cardContent}
                          </div>
                        );
                      }
                      const productPath = `/platform/${productPage}`;
                      return (
                        <a
                          key={prod.name}
                          href={assetUrl(productPath)}
                          onClick={(e) => {
                            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                            e.preventDefault();
                            handleNavClick(productPage, productPath);
                          }}
                          className={`group ${cardClassName} transition-all duration-200 hover:border-[#D8E5F6] hover:bg-[#F5F9FF] hover:shadow-[0_8px_24px_-16px_rgba(37,99,235,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] dark:hover:border-slate-700 dark:hover:bg-slate-800`}
                        >
                          {cardContent}
                        </a>
                      );
                    })}
                  </div>
                </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      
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
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              aria-label="Mobile navigation"
              className="liquid-glass-card relative z-50 mx-3 mt-2.5 flex max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto rounded-[18px] border border-white/70 p-3.5 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.48)] ring-1 ring-black/[0.04] sm:mx-6 lg:hidden dark:border-slate-700/80 dark:ring-white/[0.05]"
            >
              {navItems.map((item) => {
                const isActive =
                  item.id === "services"
                    ? page === "services"
                    : item.id === "about"
                      ? page === "about"
                      : item.id === "leadership"
                        ? page === "leadership"
                        : item.id === "contact"
                          ? page === "contact"
                          : page === "home" && activeSection === item.id;

                if (item.id === "services") {
                  return (
                    <div key={item.id} className="flex flex-col">
                      <div
                        className={`flex w-full items-center justify-between rounded-[8px] transition-colors ${
                          isActive
                            ? "bg-[var(--primary-soft)] text-[#1D4ED8] dark:text-sky-300"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
                        }`}
                      >
                        <a
                          href={assetUrl("/services")}
                          onClick={(e) => {
                            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                            e.preventDefault();
                            handleNavClick("services", "/services");
                          }}
                          className="flex-1 rounded-l-[8px] px-4 py-3 text-left text-sm font-semibold"
                        >
                          Services
                        </a>
                        <button
                          type="button"
                          aria-label="Toggle Services menu"
                          aria-expanded={mobileServicesOpen}
                          aria-controls={mobileServicesOpen ? "mobile-services-menu" : undefined}
                          onClick={() =>
                            setMobileServicesOpen((open) => !open)
                          }
                          className="inline-flex cursor-pointer items-center justify-center rounded-r-[8px] px-3.5 py-3 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                        >
                          <KeyboardArrowDownIcon
                            sx={{ fontSize: 18 }}
                            className={`transition-transform duration-200 ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                      {mobileServicesOpen && (
                        <motion.div
                          id="mobile-services-menu"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mx-2 mb-1 grid grid-cols-1 gap-0.5 overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--bg-muted)]/60 p-1"
                        >
                          {serviceCatalog.map((service) => (
                            <a
                              key={service.id}
                              href={assetUrl(`/services#service-${service.id}`)}
                              onClick={(e) => {
                                if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                                e.preventDefault();
                                e.stopPropagation();
                                handleServiceSelect(service.id);
                              }}
                              className="flex items-center gap-2.5 rounded-[4px] px-3 py-2 text-left text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-white/70 hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-[#1D4ED8] dark:hover:bg-slate-800"
                            >
                              <Icon3D
                                name={service.icon}
                                size={28}
                                bgGradient={service.color}
                                flat
                              />
                              <span>{service.title}</span>
                            </a>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  );
                }

                if (item.id === "products") {
                    return (
                      <div key={item.id} className="flex flex-col">
                        <div
                          className={`flex w-full items-center justify-between rounded-[8px] transition-colors ${
                            isActive
                              ? "bg-[var(--primary-soft)] text-[#1D4ED8] dark:text-sky-300"
                              : "text-[var(--text-secondary)] hover:bg-[var(--bg-muted)]"
                          }`}
                        >
                          <a
                            href="#products"
                            onClick={(e) => {
                              if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                              e.preventDefault();
                              handleNavClick("products", "#products", "all");
                            }}
                            className="flex-1 rounded-l-[8px] px-4 py-3 text-left text-sm font-semibold"
                          >
                            Platforms
                          </a>
                          <button
                            type="button"
                            aria-label="Toggle Platforms menu"
                            aria-expanded={mobilePlatformsOpen}
                            onClick={() =>
                              setMobilePlatformsOpen((open) => !open)
                            }
                            className="inline-flex cursor-pointer items-center justify-center rounded-r-[8px] px-3.5 py-3 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                          >
                            <KeyboardArrowDownIcon
                              sx={{ fontSize: 18 }}
                              className={`transition-transform duration-200 ${
                                mobilePlatformsOpen ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                        {mobilePlatformsOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mx-2 mb-1 flex flex-col overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--bg-muted)]/60 p-1"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                handleNavClick("medisys", "/platform/medisys")
                              }
                              className="rounded-[4px] px-3 py-2.5 text-left text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-white/70 hover:text-[var(--text)] dark:hover:bg-slate-800"
                            >
                              PulseNeX &amp; MEDISYS
                            </button>
                            {enterpriseProducts.map((product) => {
                              const lowerName = product.name.toLowerCase();
                              const isClinicPro = lowerName === "clinicpro";
                              const isNexDrift = lowerName === "nexdrift";
                              const isOrganNest =
                                lowerName === "organnest" || lowerName === "organest";
                              const isBioGate = lowerName === "biogate";
                              const isCampusX = lowerName === "campus-x" || lowerName === "campusx";
                              const isEmplOS = lowerName === "emplos" || lowerName === "emplos™";
                              return (
                                <button
                                  key={product.name}
                                  type="button"
                                  onClick={() =>
                                    isClinicPro
                                      ? handleNavClick(
                                          "clinicpro",
                                          "/platform/clinicpro"
                                        )
                                      : isNexDrift
                                        ? handleNavClick(
                                            "nexdrift",
                                            "/platform/nexdrift"
                                          )
                                        : isOrganNest
                                          ? handleNavClick(
                                              "organnest",
                                              "/platform/organnest"
                                            )
                                          : isBioGate
                                            ? handleNavClick(
                                                "biogate",
                                                "/platform/biogate"
                                              )
                                            : isCampusX
                                              ? handleNavClick(
                                                  "campusx",
                                                  "/platform/campus-x"
                                                )
                                              : isEmplOS
                                                ? handleNavClick(
                                                    "emplos",
                                                    "/platform/emplos"
                                                  )
                                                : handleNavClick(
                                                    "products",
                                                    "#products",
                                                    "enterprise"
                                                  )
                                  }
                                  className="rounded-[4px] px-3 py-2.5 text-left text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-white/70 hover:text-[var(--text)] dark:hover:bg-slate-800"
                                >
                                  {product.name}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </div>
                    );
                  }

                if (item.id === "rd") {
                  return (
                    <div key={item.id} className="flex flex-col">
                      <button
                        type="button"
                        aria-expanded={mobileRdOpen}
                        onClick={() => setMobileRdOpen((open) => !open)}
                        className="flex w-full items-center justify-between rounded-[8px] px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-muted)]"
                      >
                        <span>R&amp;D Labs</span>
                        <KeyboardArrowDownIcon
                          sx={{ fontSize: 18 }}
                          className={`transition-transform duration-200 ${
                            mobileRdOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {mobileRdOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mx-2 mb-1 flex flex-col gap-0.5 overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--bg-muted)]/60 p-1"
                        >
                          {rdLabsItems.map((lab) => (
                            <button
                              key={lab.id}
                              type="button"
                              onClick={() => handleServiceSelect(lab.serviceId)}
                              className="flex items-center gap-2.5 rounded-[4px] px-3 py-2 text-left text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:bg-white/70 hover:text-[var(--text)] dark:hover:bg-slate-800"
                            >
                              <Icon3D name={lab.icon} size={26} flat />
                              <span>{lab.title}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  );
                }

                return (
                  <a
                    key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id, item.href);
                      }}
                      className={`rounded-[8px] px-4 py-3 text-sm font-semibold transition-colors ${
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
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("contact", "/contact");
                }}
                className="group mt-2 inline-flex min-h-[44px] self-center items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(90deg,#1D4ED8_0%,#0F766E_100%)] px-4 text-sm font-semibold whitespace-nowrap text-white shadow-md sm:px-5"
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
