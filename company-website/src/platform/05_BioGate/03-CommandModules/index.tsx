import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import CommandModulesDesktop from "./desktop";
import CommandModulesMobile from "./mobile";
import CommandModulesTablet from "./tablet";

export default function CommandModulesSection() {
  const bp = useBreakpoint();
  if (bp === "mobile") return <CommandModulesMobile />;
  if (bp === "tablet") return <CommandModulesTablet />;
  return <CommandModulesDesktop />;
}
