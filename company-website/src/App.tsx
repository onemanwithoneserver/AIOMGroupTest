import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import SmoothScroll from "./components/providers/SmoothScroll";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./Home";
import Services from "./Services";
import AboutUs from "./AboutUs";
import LeadershipPage from "./Leadership";
import ContactUs from "./ContactUs";
import MedisysPage from "./platform/01_Medisys";
import ClinicProPage from "./platform/02_ClinicPro";
import NexDriftPage from "./platform/03_NexDrift";
import OrganNestPage from "./platform/04_OrganNest";
import BioGatePage from "./platform/05_BioGate";
import CampusXPage from "./platform/06_CampusX";
import EmplOSPage from "./platform/07_EmplOS";
import { useAppStore, type PageView } from "./components/store/useAppStore";
import { useGlobalScrollReveal } from "./components/hooks/useGlobalScrollReveal";
import { ScrollTrigger } from "./components/lib/gsap";
import { useLenis } from "lenis/react";

function getBasePath(): string {
  let base = import.meta.env.BASE_URL || "/";

  if (
    window.location.hostname === "onemanwithoneserver.github.io" &&
    window.location.pathname.startsWith("/AIOMGroupTest/")
  ) {
    base = "/AIOMGroupTest/";
  }

  return base.endsWith("/") ? base.slice(0, -1) : base;
}

function pageFromPathname(pathname: string): PageView {
  const lower = pathname.toLowerCase();
  if (lower.includes("/campus-x") || lower.includes("/campusx")) return "campusx";
  if (lower.includes("/emplos")) return "emplos";
  if (lower.includes("/biogate")) return "biogate";
  if (lower.includes("/organnest") || lower.includes("/organest")) return "organnest";
  if (lower.includes("/nexdrift")) return "nexdrift";
  if (lower.includes("/clinicpro")) return "clinicpro";
  if (lower.includes("/medisys")) return "medisys";
  if (lower.includes("/services")) return "services";
  if (lower.endsWith("/leadership") || lower.endsWith("/leadership/")) {
    return "leadership";
  }
  if (lower.endsWith("/about") || lower.endsWith("/about/")) return "about";
  if (lower.endsWith("/contact") || lower.endsWith("/contact/")) {
    return "contact";
  }
  return "home";
}

export default function App() {
  const page = useAppStore((s) => s.page);
  const setPage = useAppStore((s) => s.setPage);
  const setActiveSection = useAppStore((s) => s.setActiveSection);
  const lenis = useLenis();
  const pendingServiceHash = useRef<string | null>(null);

  useGlobalScrollReveal(page);

  const resetNativeScroll = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const scrollToTop = useCallback(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
    resetNativeScroll();
  }, [lenis, resetNativeScroll]);

  const scrollToHash = useCallback(
    (hash: string) => {
      const element = document.querySelector(hash);
      if (!element) return;
      const offset = hash.startsWith("#service-") ? -68 : -80;
      if (lenis && hash.startsWith("#service-")) {
        lenis.resize();
        lenis.scrollTo(element, { offset, force: true });
        return;
      }
      lenis?.scrollTo(element, {
        offset,
        immediate: false,
        force: true,
      });
      element.scrollIntoView({ block: "start", behavior: "smooth" });
    },
    [lenis]
  );

  const handleNavigate = useCallback(
    (nextPage: PageView, hash?: string) => {
      const base = getBasePath();
      pendingServiceHash.current =
        nextPage === "services" && page !== "services" && hash ? hash : null;
      setPage(nextPage);

      if (nextPage === "services") {
        setActiveSection("services");
        const nextUrl = hash ? `${base}/services${hash}` : `${base}/services`;
        window.history.pushState({}, "", nextUrl);
        if (!hash) {
          scrollToTop();
        } else if (page === "services") {
          scrollToHash(hash);
          ScrollTrigger.refresh();
        }
        return;
      }

      if (nextPage === "medisys") {
        setActiveSection("products");
        const nextUrl = hash ? `${base}/platform/medisys${hash}` : `${base}/platform/medisys`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      if (nextPage === "clinicpro") {
        setActiveSection("products");
        const nextUrl = hash ? `${base}/platform/clinicpro${hash}` : `${base}/platform/clinicpro`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      if (nextPage === "nexdrift") {
        setActiveSection("products");
        const nextUrl = hash ? `${base}/platform/nexdrift${hash}` : `${base}/platform/nexdrift`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      if (nextPage === "organnest") {
        setActiveSection("products");
        const nextUrl = hash ? `${base}/platform/organnest${hash}` : `${base}/platform/organnest`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      if (nextPage === "campusx") {
        setActiveSection("products");
        const nextUrl = hash ? `${base}/platform/campus-x${hash}` : `${base}/platform/campus-x`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      if (nextPage === "emplos") {
        setActiveSection("products");
        const nextUrl = hash ? `${base}/platform/emplos${hash}` : `${base}/platform/emplos`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      if (nextPage === "biogate") {
        setActiveSection("products");
        const nextUrl = hash ? `${base}/platform/biogate${hash}` : `${base}/platform/biogate`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      if (nextPage === "about") {
        setActiveSection("about");
        const nextUrl = hash ? `${base}/about${hash}` : `${base}/about`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      if (nextPage === "leadership") {
        setActiveSection("leadership");
        const nextUrl = hash ? `${base}/leadership${hash}` : `${base}/leadership`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      if (nextPage === "contact") {
        setActiveSection("contact");
        const nextUrl = hash ? `${base}/contact${hash}` : `${base}/contact`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              scrollToHash(hash);
              ScrollTrigger.refresh();
            });
          });
        } else {
          scrollToTop();
        }
        return;
      }

      const nextSection = hash ? hash.replace(/^#/, "") : "home";
      setActiveSection(nextSection);
      const homeUrl = hash ? `${base}/${hash}` : `${base}/`;
      window.history.pushState({}, "", homeUrl);

      if (hash) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollToHash(hash);
            ScrollTrigger.refresh();
          });
        });
      } else {
        scrollToTop();
      }
    },
    [page, setPage, setActiveSection, scrollToTop, scrollToHash]
  );

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    return () => {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "auto";
      }
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    const resetScroll = () => {
      if (hash) {
        scrollToHash(hash);
      } else {
        scrollToTop();
      }
      ScrollTrigger.refresh();
    };

    resetScroll();
    requestAnimationFrame(resetScroll);
    requestAnimationFrame(() => {
      requestAnimationFrame(resetScroll);
    });
  }, [page, scrollToTop, scrollToHash]);

  useEffect(() => {
    const onPopState = () => {
      const next = pageFromPathname(window.location.pathname);
      const hash = window.location.hash;
      pendingServiceHash.current =
        next === "services" && next !== page && hash.startsWith("#service-")
          ? hash
          : null;
      setPage(next);
      setActiveSection(next === "home" ? "home" : next);
      requestAnimationFrame(() => {
        if (hash && !pendingServiceHash.current) {
          scrollToHash(hash);
        } else if (pendingServiceHash.current) {
          return;
        } else {
          scrollToTop();
        }
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [page, setPage, setActiveSection, scrollToTop, scrollToHash]);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href='#contact']");
      if (anchor && !e.defaultPrevented) {
        e.preventDefault();
        handleNavigate("contact");
      }
    };
    document.addEventListener("click", onDocumentClick);
    return () => document.removeEventListener("click", onDocumentClick);
  }, [handleNavigate]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [page]);

  return (
    <SmoothScroll>
      <a
        href="#main-content"
        className="fixed -top-24 left-4 z-50 rounded-[8px] bg-[#2563eb] px-4 py-2 text-sm font-semibold text-white transition-all focus:top-4"
      >
        Skip to main content
      </a>

      <Navbar onNavigate={handleNavigate} />

      <main id="main-content" className="relative z-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onAnimationComplete={() => {
              const hash = pendingServiceHash.current;
              if (page === "services" && hash && window.location.hash === hash) {
                pendingServiceHash.current = null;
                scrollToHash(hash);
                ScrollTrigger.refresh();
              }
            }}
          >
            {page === "services" ? (
              <Services onNavigate={handleNavigate} />
            ) : page === "medisys" ? (
              <MedisysPage onNavigate={handleNavigate} />
            ) : page === "clinicpro" ? (
              <ClinicProPage onNavigate={handleNavigate} />
            ) : page === "nexdrift" ? (
              <NexDriftPage onNavigate={handleNavigate} />
            ) : page === "organnest" ? (
              <OrganNestPage onNavigate={handleNavigate} />
            ) : page === "biogate" ? (
              <BioGatePage onNavigate={handleNavigate} />
            ) : page === "campusx" ? (
              <CampusXPage onNavigate={handleNavigate} />
            ) : page === "emplos" ? (
              <EmplOSPage onNavigate={handleNavigate} />
            ) : page === "about" ? (
              <AboutUs onNavigate={handleNavigate} />
            ) : page === "leadership" ? (
              <LeadershipPage onNavigate={handleNavigate} />
            ) : page === "contact" ? (
              <ContactUs onNavigate={handleNavigate} />
            ) : (
              <Home onNavigate={handleNavigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />
    </SmoothScroll>
  );
}
