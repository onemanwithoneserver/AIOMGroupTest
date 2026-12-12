import type { OrganNestIconKey } from "../shared";

export interface RoleCapability {
  title: string;
  desc: string;
  icon: OrganNestIconKey;
}

export const ecosystemData = {
  eyebrow: "DUAL-SIDED ECOSYSTEM",
  titleStart: "A Better Way to Buy Fresh. ",
  titleAccent: "A Better Way to Sell.",
  subtitle:
    "OrganNest creates a transparent agricultural ecosystem where farmers get direct access to customers and consumers get fresh produce straight from farms.",
  farmersTitle: "For Farmers",
  farmersSubtitle: "Digital storefront, direct order control, and fair margins.",
  farmersAccent: "#0F766E",
  farmerCapabilities: [
    {
      title: "Digital farm profile",
      desc: "Register and create your verified digital farm profile.",
      icon: "register",
    },
    {
      title: "Rich produce listings",
      desc: "List agricultural products with photos, prices and availability.",
      icon: "store",
    },
    {
      title: "Order management",
      desc: "Manage incoming customer orders from one simple dashboard.",
      icon: "inventory",
    },
    {
      title: "Stock-based confirmation",
      desc: "Accept or reject orders based on real-time stock availability.",
      icon: "confirm",
    },
    {
      title: "Direct delivery",
      desc: "Deliver freshly harvested products directly to customers.",
      icon: "shipping",
    },
    {
      title: "Loyal customer base",
      desc: "Build direct buyer relationships and grow your farm business.",
      icon: "trending",
    },
  ] as RoleCapability[],
  consumersTitle: "For Consumers",
  consumersSubtitle: "Verified farm origin, transparent prices, and farm-fresh delivery.",
  consumersAccent: "#1D4ED8",
  consumerCapabilities: [
    {
      title: "Discover local farms",
      desc: "Discover fresh produce directly from registered farmers.",
      icon: "eco",
    },
    {
      title: "Smart farm browsing",
      desc: "Browse products by category, location and farm.",
      icon: "location",
    },
    {
      title: "Full transparency",
      desc: "View clear product details, farmer-set prices and availability.",
      icon: "price",
    },
    {
      title: "Order directly",
      desc: "Place orders directly with the farmers who grow your food.",
      icon: "basket",
    },
    {
      title: "Farm-to-home delivery",
      desc: "Receive fresh produce delivered directly by the farmer.",
      icon: "shipping",
    },
    {
      title: "Support local agriculture",
      desc: "Empower local farming communities with every purchase.",
      icon: "support",
    },
  ] as RoleCapability[],
};
