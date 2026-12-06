import { create } from "zustand";

export type ThemeMode = "light" | "dark";
export type PageView = "home" | "contact";
export type ProductFilter = "all" | "healthcare" | "enterprise";

interface AppState {
  theme: ThemeMode;
  page: PageView;
  activeSection: string;
  activeRobotIndex: number;
  robotWaveCount: number;
  soundEnabled: boolean;
  musicPlaying: boolean;
  productFilter: ProductFilter;
  selectedOfficeId: string;

  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setPage: (page: PageView) => void;
  setActiveSection: (id: string) => void;
  setActiveRobotIndex: (index: number) => void;
  triggerRobotWave: () => void;
  toggleSound: () => void;
  setMusicPlaying: (playing: boolean) => void;
  setProductFilter: (filter: ProductFilter) => void;
  setSelectedOfficeId: (id: string) => void;
}

function getInitialTheme(): ThemeMode {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function getInitialPage(): PageView {
  if (typeof window === "undefined") return "home";
  return window.location.pathname.endsWith("/contact") ||
    window.location.pathname.endsWith("/contact/")
    ? "contact"
    : "home";
}

export const useAppStore = create<AppState>((set, get) => ({
  theme: getInitialTheme(),
  page: getInitialPage(),
  activeSection: getInitialPage() === "contact" ? "contact" : "home",
  activeRobotIndex: 0,
  robotWaveCount: 0,
  soundEnabled: true,
  musicPlaying: false,
  productFilter: "all",
  selectedOfficeId: "malaysia",

  setTheme: (theme) => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
    }
    try {
      localStorage.setItem("aiom-theme", theme);
    } catch {
      // ignore storage errors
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
  setMusicPlaying: (musicPlaying) => set({ musicPlaying }),
  setProductFilter: (productFilter) => set({ productFilter }),
  setSelectedOfficeId: (selectedOfficeId) => set({ selectedOfficeId }),
}));
