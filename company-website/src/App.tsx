import { useEffect } from "react";
import SmoothScroll from "./components/providers/SmoothScroll";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Clients from "./components/sections/Clients";
import Services from "./components/sections/Services";
import PulseNeX from "./components/sections/PulseNeX";
import Products from "./components/sections/Products";
import Team from "./components/sections/Team";
import Contact from "./components/sections/Contact";
import { useAppStore, type PageView } from "./store/useAppStore";

export default function App() {
  const page = useAppStore((s) => s.page);
  const setPage = useAppStore((s) => s.setPage);

  useEffect(() => {
    const onPopState = () => {
      const next: PageView =
        window.location.pathname.endsWith("/contact") ||
        window.location.pathname.endsWith("/contact/")
          ? "contact"
          : "home";
      setPage(next);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [setPage]);

  function handleNavigate(nextPage: PageView, hash?: string) {
    setPage(nextPage);
    if (nextPage === "contact") {
      window.history.pushState({}, "", "/contact");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.history.pushState({}, "", hash ? `/${hash}` : "/");
      if (hash) {
        requestAnimationFrame(() => {
          const target = document.querySelector(hash);
          target?.scrollIntoView({ behavior: "smooth" });
        });
      }
    }
  }

  return (
    <SmoothScroll>
      <a
        href="#main-content"
        className="fixed -top-24 left-4 z-50 rounded-lg bg-[#2563eb] px-4 py-2 text-sm font-semibold text-white transition-all focus:top-4"
      >
        Skip to main content
      </a>

      <Navbar onNavigate={handleNavigate} />

      <main id="main-content" className={page === "contact" ? "pt-16" : ""}>
        {page === "contact" ? (
          <Contact />
        ) : (
          <>
            <Hero />
            <About />
            <Clients />
            <Services />
            <PulseNeX />
            <Products />
            <Team />
            <Contact />
          </>
        )}
      </main>

      <Footer onOpenContactPage={() => handleNavigate("contact")} />
    </SmoothScroll>
  );
}
