import { useCallback, useEffect } from "react";
import SmoothScroll from "./components/providers/SmoothScroll";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./Home";
import AboutUs from "./AboutUs";
import ContactUs from "./ContactUs";
import { useAppStore, type PageView } from "./components/store/useAppStore";
import { ScrollTrigger } from "./components/lib/gsap";

function getBasePath(): string {
  const base = import.meta.env.BASE_URL || "/";
  return base.endsWith("/") ? base.slice(0, -1) : base;
}

function pageFromPathname(pathname: string): PageView {
  const lower = pathname.toLowerCase();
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

  const handleNavigate = useCallback(
    (nextPage: PageView, hash?: string) => {
      const isSamePage = page === nextPage;
      const base = getBasePath();
      setPage(nextPage);

      if (nextPage === "about") {
        setActiveSection("about");
        const nextUrl = hash ? `${base}/about${hash}` : `${base}/about`;
        window.history.pushState({}, "", nextUrl);
        if (hash) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
              ScrollTrigger.refresh();
            });
          });
        } else {
          window.scrollTo({ top: 0, behavior: isSamePage ? "smooth" : "auto" });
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
              document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
              ScrollTrigger.refresh();
            });
          });
        } else {
          window.scrollTo({ top: 0, behavior: isSamePage ? "smooth" : "auto" });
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
            document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
            ScrollTrigger.refresh();
          });
        });
      } else {
        window.scrollTo({ top: 0, behavior: isSamePage ? "smooth" : "auto" });
      }
    },
    [page, setPage, setActiveSection]
  );

  useEffect(() => {
    const onPopState = () => {
      const next = pageFromPathname(window.location.pathname);
      setPage(next);
      setActiveSection(next === "home" ? "home" : next);
      requestAnimationFrame(() => {
        if (window.location.hash) {
          document
            .querySelector(window.location.hash)
            ?.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [setPage, setActiveSection]);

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

      <main id="main-content">
        {page === "about" ? (
          <AboutUs onNavigate={handleNavigate} />
        ) : page === "contact" ? (
          <ContactUs onNavigate={handleNavigate} />
        ) : (
          <Home onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </SmoothScroll>
  );
}
