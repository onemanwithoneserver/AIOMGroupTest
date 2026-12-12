import { useBreakpoint } from "../../../components/hooks/useBreakpoint";
import type { CommunityMissionProps } from "./data";
import CommunityMissionDesktop from "./desktop";
import CommunityMissionMobile from "./mobile";
import CommunityMissionTablet from "./tablet";

export default function CommunityMissionSection(props: CommunityMissionProps) {
  const bp = useBreakpoint();
  if (bp === "mobile") return <CommunityMissionMobile {...props} />;
  if (bp === "tablet") return <CommunityMissionTablet {...props} />;
  return <CommunityMissionDesktop {...props} />;
}
