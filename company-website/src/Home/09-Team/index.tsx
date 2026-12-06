import { useBreakpoint } from "../../components/hooks/useBreakpoint";
import { TeamDesktop } from "./desktop";
import { TeamTablet } from "./tablet";
import { TeamMobile } from "./mobile";

export function Team() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <TeamMobile />;
  if (bp === "tablet") return <TeamTablet />;
  return <TeamDesktop />;
}
