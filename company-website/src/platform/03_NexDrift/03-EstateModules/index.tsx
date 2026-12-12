import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import EstateModulesDesktop from "./desktop";
import EstateModulesMobile from "./mobile";
import EstateModulesTablet from "./tablet";

export default function EstateModulesSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <EstateModulesMobile />;
  if (bp === "tablet") return <EstateModulesTablet />;
  return <EstateModulesDesktop />;
}
