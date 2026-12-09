export interface DeliveryStep {
  number: string;
  title: string;
  desc: string;
  accent: string;
}

export const deliveryProcessHeader = {
  title: "How we work",
};

export const deliverySteps: DeliveryStep[] = [
  {
    number: "1",
    title: "Discover",
    desc: "We align on your goals, technical environment, and success criteria.",
    accent: "#1D4ED8",
  },
  {
    number: "2",
    title: "Plan",
    desc: "We define the architecture blueprint, clear timeline, and milestone costs.",
    accent: "#0F766E",
  },
  {
    number: "3",
    title: "Deliver",
    desc: "We build, test, and verify production increments with regular demos.",
    accent: "#1D4ED8",
  },
  {
    number: "4",
    title: "Support",
    desc: "We stay close after launch with monitoring, SLAs, and iteration.",
    accent: "#0F766E",
  },
];
