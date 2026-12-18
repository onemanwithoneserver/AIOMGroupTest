import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import PlatformFloatingNav from "../../_shared/PlatformFloatingNav";
import PatientJourneyDesktop from "./desktop";
import PatientJourneyTablet from "./tablet";
import PatientJourneyMobile from "./mobile";

const sections = [
  { id: "medisys-journey", label: "Patient Journey", accent: "#1D4ED8" },
  { id: "medisys-workflows", label: "Clinical Ops", accent: "#0F766E" },
  { id: "medisys-ecosystem", label: "Platform Hub", accent: "#0369A1" },
  { id: "medisys-extensions", label: "LATA & EasyDoc", accent: "#6D28D9" },
  { id: "medisys-certifications", label: "Certifications", accent: "#6D28D9" },
] as const;

export default function PatientJourney({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  return (
    <>
      <PlatformFloatingNav
        key={bp}
        productName="MEDISYS™"
        heroId="medisys-hero"
        endSectionId="medisys-certifications"
        sections={sections}
        layoutId="medisysQuickNavPill"
        onNavigate={onNavigate}
      />
      {bp === "mobile" ? (
        <PatientJourneyMobile />
      ) : bp === "tablet" ? (
        <PatientJourneyTablet />
      ) : (
        <PatientJourneyDesktop />
      )}
    </>
  );
}
