import AgricultureOutlinedIcon from "@mui/icons-material/AgricultureOutlined";
import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import EcoOutlinedIcon from "@mui/icons-material/SpaOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import ShoppingBasketOutlinedIcon from "@mui/icons-material/ShoppingBasketOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import VolunteerActivismOutlinedIcon from "@mui/icons-material/VolunteerActivismOutlined";

export type OrganNestIconKey =
  | "farm"
  | "eco"
  | "store"
  | "basket"
  | "shipping"
  | "verified"
  | "community"
  | "handshake"
  | "inventory"
  | "price"
  | "location"
  | "devices"
  | "trending"
  | "notifications"
  | "check"
  | "register"
  | "confirm"
  | "support"
  | "globe"
  | "rocket";

export function OrganNestIcon({
  name,
  size = 18,
  className = "",
}: {
  name: OrganNestIconKey;
  size?: number;
  className?: string;
}) {
  const props = {
    sx: { fontSize: size },
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "farm":
      return <AgricultureOutlinedIcon {...props} />;
    case "eco":
      return <EcoOutlinedIcon {...props} />;
    case "store":
      return <StorefrontOutlinedIcon {...props} />;
    case "basket":
      return <ShoppingBasketOutlinedIcon {...props} />;
    case "shipping":
      return <LocalShippingOutlinedIcon {...props} />;
    case "verified":
      return <VerifiedOutlinedIcon {...props} />;
    case "community":
      return <GroupsOutlinedIcon {...props} />;
    case "handshake":
      return <HandshakeOutlinedIcon {...props} />;
    case "inventory":
      return <Inventory2OutlinedIcon {...props} />;
    case "price":
      return <LocalOfferOutlinedIcon {...props} />;
    case "location":
      return <LocationOnOutlinedIcon {...props} />;
    case "devices":
      return <DevicesOutlinedIcon {...props} />;
    case "trending":
      return <TrendingUpOutlinedIcon {...props} />;
    case "notifications":
      return <NotificationsActiveOutlinedIcon {...props} />;
    case "check":
      return <CheckCircleOutlineOutlinedIcon {...props} />;
    case "register":
      return <PersonAddAltOutlinedIcon {...props} />;
    case "confirm":
      return <FactCheckOutlinedIcon {...props} />;
    case "support":
      return <VolunteerActivismOutlinedIcon {...props} />;
    case "globe":
      return <PublicOutlinedIcon {...props} />;
    case "rocket":
      return <RocketLaunchOutlinedIcon {...props} />;
  }
}
