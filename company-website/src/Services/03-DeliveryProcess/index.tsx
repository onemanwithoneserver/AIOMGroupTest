import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import DeliveryProcessDesktop from "./desktop";
import DeliveryProcessTablet from "./tablet";
import DeliveryProcessMobile from "./mobile";

export default function DeliveryProcess() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <DeliveryProcessMobile />;
  if (bp === "tablet") return <DeliveryProcessTablet />;
  return <DeliveryProcessDesktop />;
}
