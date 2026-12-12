import type { OrganNestIconKey } from "../shared";

export interface FarmStep {
  num: string;
  title: string;
  desc: string;
  detail: string;
  tag: string;
  icon: OrganNestIconKey;
  accent: string;
}

export const howOrganNestData = {
  eyebrow: "HOW ORGANNEST WORKS",
  titleStart: "From farm gate to doorstep in ",
  titleAccent: "five simple steps",
  subtitle:
    "A streamlined, transparent workflow designed so farmers focus on growing and delivering quality produce while consumers order directly from trusted local farms.",
  callout:
    "No unnecessary middlemen. No complicated supply chains. Just a direct connection between the people who grow our food and the people who consume it.",
  steps: [
    {
      num: "01",
      title: "Farmers Register",
      desc: "Farmers sign up, create their profiles and register their farms.",
      detail:
        "Onboarding takes minutes—growers verify their farm identity, location, and growing practices to establish a trusted digital farm storefront.",
      tag: "Farm Onboarding",
      icon: "register",
      accent: "#0F766E",
    },
    {
      num: "02",
      title: "Products Are Listed",
      desc: "Farmers upload their agricultural products, images, prices and available quantities.",
      detail:
        "Full pricing autonomy lets farmers showcase fresh harvests with real photos, unit quantities, and seasonal availability updated anytime.",
      tag: "Live Catalog",
      icon: "store",
      accent: "#1D4ED8",
    },
    {
      num: "03",
      title: "Consumers Place Orders",
      desc: "Customers browse nearby farms, select products and place orders directly.",
      detail:
        "Households filter by category, location, and farm profile to see exactly who grew each item before ordering straight from the source.",
      tag: "Direct Ordering",
      icon: "basket",
      accent: "#0F766E",
    },
    {
      num: "04",
      title: "Farmers Confirm Orders",
      desc: "Farmers receive order notifications, confirm availability and prepare the products.",
      detail:
        "Instant order alerts allow farmers to accept or decline requests based on real harvest stock, preventing overselling and waste.",
      tag: "Stock Control",
      icon: "notifications",
      accent: "#1D4ED8",
    },
    {
      num: "05",
      title: "Direct Farm-to-Home Delivery",
      desc: "Farmers arrange delivery directly to consumers, ensuring a direct connection from farm to home.",
      detail:
        "Produce moves straight from harvest to the customer's kitchen—fresher food for families and stronger direct margins for growers.",
      tag: "Farm-to-Home",
      icon: "shipping",
      accent: "#0F766E",
    },
  ] as FarmStep[],
};
