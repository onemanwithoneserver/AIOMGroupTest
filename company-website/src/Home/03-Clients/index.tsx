import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import ClientsDesktop from "./desktop";
import ClientsTablet from "./tablet";
import ClientsMobile from "./mobile";

export default function Clients() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <ClientsMobile />;
  if (bp === "tablet") return <ClientsTablet />;
  return <ClientsDesktop />;
}
