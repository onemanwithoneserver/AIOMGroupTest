import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import StudentLifecycleDesktop from "./desktop";
import StudentLifecycleTablet from "./tablet";
import StudentLifecycleMobile from "./mobile";

const sections = [
  { id: "campusx-lifecycle", label: "Student Lifecycle", accent: "#1D4ED8" },
  { id: "campusx-operations", label: "Operations & Campuses", accent: "#0F766E" },
  { id: "campusx-why", label: "Why Campus-X", accent: "#6D28D9" },
] as const;

export default function StudentLifecycleSection({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  return (
    <>
      <PlatformFloatingNav
        key={bp}
        productName="Campus-X"
        heroId="campusx-hero"
        endSectionId="campusx-why"
        sections={sections}
        layoutId="campusXQuickNavPill"
        onNavigate={onNavigate}
      />
      {bp === "mobile" ? (
        <StudentLifecycleMobile />
      ) : bp === "tablet" ? (
        <StudentLifecycleTablet />
      ) : (
        <StudentLifecycleDesktop />
      )}
    </>
  );
}
