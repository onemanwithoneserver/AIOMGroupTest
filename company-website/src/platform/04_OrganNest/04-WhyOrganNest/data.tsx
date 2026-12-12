import type { OrganNestIconKey } from "../shared";

export interface OrganNestBenefit {
  title: string;
  desc: string;
  icon: OrganNestIconKey;
  accent: string;
}

export const whyOrganNestData = {
  eyebrow: "WHY ORGANNEST?",
  titleStart: "Built for fair markets, ",
  titleAccent: "freshness & digital empowerment",
  subtitle:
    "Every part of OrganNest removes friction between growers and households—delivering fairer returns for farmers and fresher food for families.",
  benefits: [
    {
      title: "Direct Farmer Access",
      desc: "Connect with farmers without unnecessary intermediaries.",
      icon: "handshake",
      accent: "#0F766E",
    },
    {
      title: "Better Farmer Opportunities",
      desc: "Give farmers a digital platform to reach more customers.",
      icon: "trending",
      accent: "#1D4ED8",
    },
    {
      title: "Freshness & Transparency",
      desc: "Know where your products come from and who grows them.",
      icon: "verified",
      accent: "#0F766E",
    },
    {
      title: "Fair Market Access",
      desc: "Farmers can set and manage their own product prices.",
      icon: "price",
      accent: "#1D4ED8",
    },
    {
      title: "Local Agriculture Support",
      desc: "Encourage local farming communities and sustainable agricultural practices.",
      icon: "support",
      accent: "#0F766E",
    },
    {
      title: "Digital Empowerment",
      desc: "Bring traditional agriculture into the digital economy.",
      icon: "devices",
      accent: "#1D4ED8",
    },
  ] as OrganNestBenefit[],
  traditionalFlow: ["Farm", "Broker", "Wholesaler", "Distributor", "Retail", "Home"],
  organNestFlow: ["Registered Farm", "OrganNest Direct Marketplace", "Your Home"],
};
