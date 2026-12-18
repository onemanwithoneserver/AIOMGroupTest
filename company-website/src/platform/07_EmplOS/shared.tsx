import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import CloudDoneOutlinedIcon from "@mui/icons-material/CloudDoneOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

export type EmplOSIconKey =
  | "groups"
  | "recruit"
  | "attendance"
  | "payroll"
  | "expense"
  | "finance"
  | "performance"
  | "learning"
  | "assets"
  | "reports"
  | "ai"
  | "globe"
  | "security"
  | "business"
  | "check"
  | "hub"
  | "verified"
  | "cloud";

export function EmplOSIcon({
  name,
  size = 18,
  className = "",
}: {
  name: EmplOSIconKey;
  size?: number;
  className?: string;
}) {
  const props = {
    sx: { fontSize: size },
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "groups":
      return <GroupsOutlinedIcon {...props} />;
    case "recruit":
      return <PersonAddAltOutlinedIcon {...props} />;
    case "attendance":
      return <EventAvailableOutlinedIcon {...props} />;
    case "payroll":
      return <PaymentsOutlinedIcon {...props} />;
    case "expense":
      return <ReceiptLongOutlinedIcon {...props} />;
    case "finance":
      return <AccountBalanceOutlinedIcon {...props} />;
    case "performance":
      return <TrendingUpOutlinedIcon {...props} />;
    case "learning":
      return <SchoolOutlinedIcon {...props} />;
    case "assets":
      return <DevicesOutlinedIcon {...props} />;
    case "reports":
      return <AssessmentOutlinedIcon {...props} />;
    case "ai":
      return <AutoAwesomeOutlinedIcon {...props} />;
    case "globe":
      return <PublicOutlinedIcon {...props} />;
    case "security":
      return <SecurityOutlinedIcon {...props} />;
    case "business":
      return <BusinessOutlinedIcon {...props} />;
    case "check":
      return <CheckCircleOutlineOutlinedIcon {...props} />;
    case "hub":
      return <HubOutlinedIcon {...props} />;
    case "verified":
      return <VerifiedUserOutlinedIcon {...props} />;
    case "cloud":
      return <CloudDoneOutlinedIcon {...props} />;
  }
}
