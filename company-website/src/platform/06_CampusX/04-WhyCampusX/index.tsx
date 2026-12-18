import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import WhyCampusXDesktop from "./desktop";
import WhyCampusXTablet from "./tablet";
import WhyCampusXMobile from "./mobile";

export default function WhyCampusXSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <WhyCampusXMobile />;
  if (bp === "tablet") return <WhyCampusXTablet />;
  return <WhyCampusXDesktop />;
}
