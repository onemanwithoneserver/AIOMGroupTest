import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { PageView } from "../../../components/store/useAppStore";
import PatientJourneyDesktop from "./desktop";
import PatientJourneyTablet from "./tablet";
import PatientJourneyMobile from "./mobile";

export default function PatientJourney({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <PatientJourneyMobile />;
  if (bp === "tablet") return <PatientJourneyTablet />;
  return <PatientJourneyDesktop onNavigate={onNavigate} />;
}
