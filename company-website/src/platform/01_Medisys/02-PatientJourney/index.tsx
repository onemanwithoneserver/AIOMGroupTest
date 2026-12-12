import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import PatientJourneyDesktop from "./desktop";
import PatientJourneyTablet from "./tablet";
import PatientJourneyMobile from "./mobile";

export default function PatientJourney() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <PatientJourneyMobile />;
  if (bp === "tablet") return <PatientJourneyTablet />;
  return <PatientJourneyDesktop />;
}
