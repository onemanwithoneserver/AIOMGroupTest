import { create } from "zustand";

export type ThemeMode = "light" | "dark";
export type PageView = "home" | "services" | "about" | "leadership" | "contact" | "medisys" | "clinicpro" | "nexdrift" | "organnest" | "biogate" | "campusx" | "emplos";
export type ProductFilter = "all" | "healthcare" | "enterprise";
export type ServiceId =
  | "software"
  | "ai"
  | "cloud"
  | "mobile"
  | "web"
  | "uiux"
  | "cybersecurity"
  | "data";

const VALID_SERVICE_IDS: ServiceId[] = [
  "software",
  "ai",
  "cloud",
  "mobile",
  "web",
  "uiux",
  "cybersecurity",
  "data",
];

export function isValidServiceId(value: string): value is ServiceId {
  return (VALID_SERVICE_IDS as string[]).includes(value);
}

interface AppState {
  theme: ThemeMode;
  page: PageView;
  activeSection: string;
  activeRobotIndex: number;
  robotWaveCount: number;
  soundEnabled: boolean;
  productFilter: ProductFilter;
  selectedServiceId: ServiceId;
  servicesSubNavActive: boolean;

  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setPage: (page: PageView) => void;
  setActiveSection: (id: string) => void;
  setActiveRobotIndex: (index: number) => void;
  triggerRobotWave: () => void;
  toggleSound: () => void;
  setProductFilter: (filter: ProductFilter) => void;
  setSelectedServiceId: (id: ServiceId) => void;
  setServicesSubNavActive: (active: boolean) => void;
}

function getInitialTheme(): ThemeMode {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getInitialPage(): PageView {
  if (typeof window === "undefined") return "home";
  const path = window.location.pathname.toLowerCase();
  if (path.includes("/campus-x") || path.includes("/campusx")) return "campusx";
  if (path.includes("/emplos")) return "emplos";
  if (path.includes("/biogate")) return "biogate";
  if (path.includes("/organnest") || path.includes("/organest")) return "organnest";
  if (path.includes("/nexdrift")) return "nexdrift";
  if (path.includes("/clinicpro")) return "clinicpro";
  if (path.includes("/medisys")) return "medisys";
  if (path.includes("/services")) return "services";
  if (path.endsWith("/leadership") || path.endsWith("/leadership/")) {
    return "leadership";
  }
  if (path.endsWith("/about") || path.endsWith("/about/")) return "about";
  if (path.endsWith("/contact") || path.endsWith("/contact/")) return "contact";
  return "home";
}

function getInitialServiceId(): ServiceId {
  if (typeof window === "undefined") return "software";
  const segments = window.location.pathname.toLowerCase().split("/").filter(Boolean);
  const last = segments[segments.length - 1] ?? "";
  if (isValidServiceId(last)) return last;
  const hash = window.location.hash.replace(/^#(?:service-)?/, "").toLowerCase();
  if (isValidServiceId(hash)) return hash;
  return "software";
}

export const useAppStore = create<AppState>((set, get) => ({
  theme: getInitialTheme(),
  page: getInitialPage(),
  activeSection:
    getInitialPage() === "services"
      ? "services"
      : getInitialPage() === "leadership"
        ? "leadership"
        : getInitialPage() === "about"
          ? "about"
          : getInitialPage() === "contact"
            ? "contact"
            : "home",
  activeRobotIndex: 0,
  robotWaveCount: 0,
  soundEnabled: true,
  productFilter: "all",
  selectedServiceId: getInitialServiceId(),
  servicesSubNavActive: false,

  setTheme: (theme) => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
    }
    try {
      localStorage.setItem("aiom-theme", theme);
    } catch {
      void 0;
    }
    set({ theme });
  },

  toggleTheme: () => {
    const next: ThemeMode = get().theme === "dark" ? "light" : "dark";
    get().setTheme(next);
  },

  setPage: (page) => set({ page }),
  setActiveSection: (activeSection) => set({ activeSection }),
  setActiveRobotIndex: (activeRobotIndex) => set({ activeRobotIndex }),
  triggerRobotWave: () =>
    set((s) => ({ robotWaveCount: s.robotWaveCount + 1 })),
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  setProductFilter: (productFilter) => set({ productFilter }),
  setSelectedServiceId: (selectedServiceId) => set({ selectedServiceId }),
  setServicesSubNavActive: (servicesSubNavActive) => set({ servicesSubNavActive }),
}));
