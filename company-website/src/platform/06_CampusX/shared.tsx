import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DomainOutlinedIcon from "@mui/icons-material/DomainOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";

export type CampusXIconKey =
  | "school"
  | "admission"
  | "student"
  | "academics"
  | "assessment"
  | "placement"
  | "alumni"
  | "dashboard"
  | "workflow"
  | "insights"
  | "rbac"
  | "document"
  | "hub"
  | "campus"
  | "ai"
  | "check"
  | "groups"
  | "calendar"
  | "audit";

export function CampusXIcon({
  name,
  size = 18,
  className = "",
}: {
  name: CampusXIconKey;
  size?: number;
  className?: string;
}) {
  const props = {
    sx: { fontSize: size },
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "school":
      return <SchoolOutlinedIcon {...props} />;
    case "admission":
      return <PersonAddAltOutlinedIcon {...props} />;
    case "student":
      return <BadgeOutlinedIcon {...props} />;
    case "academics":
      return <MenuBookOutlinedIcon {...props} />;
    case "assessment":
      return <QuizOutlinedIcon {...props} />;
    case "placement":
      return <WorkOutlineOutlinedIcon {...props} />;
    case "alumni":
      return <WorkspacePremiumOutlinedIcon {...props} />;
    case "dashboard":
      return <DashboardOutlinedIcon {...props} />;
    case "workflow":
      return <AccountTreeOutlinedIcon {...props} />;
    case "insights":
      return <InsightsOutlinedIcon {...props} />;
    case "rbac":
      return <AdminPanelSettingsOutlinedIcon {...props} />;
    case "document":
      return <DescriptionOutlinedIcon {...props} />;
    case "hub":
      return <HubOutlinedIcon {...props} />;
    case "campus":
      return <DomainOutlinedIcon {...props} />;
    case "ai":
      return <AutoAwesomeOutlinedIcon {...props} />;
    case "check":
      return <CheckCircleOutlineOutlinedIcon {...props} />;
    case "groups":
      return <GroupsOutlinedIcon {...props} />;
    case "calendar":
      return <CalendarMonthOutlinedIcon {...props} />;
    case "audit":
      return <FactCheckOutlinedIcon {...props} />;
  }
}
