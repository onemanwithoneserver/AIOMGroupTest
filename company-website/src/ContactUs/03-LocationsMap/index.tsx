import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import LocationsMapDesktop from "./desktop";
import LocationsMapTablet from "./tablet";
import LocationsMapMobile from "./mobile";

export default function LocationsMap() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <LocationsMapMobile />;
  if (bp === "tablet") return <LocationsMapTablet />;
  return <LocationsMapDesktop />;
}
