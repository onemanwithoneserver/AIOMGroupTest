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
    title: "1. Discover",
    desc: "We align on your goals, technical environment, and success criteria.",
    accent: "#3B82F6",
  },
  {
    number: "2",
    title: "2. Plan",
    desc: "We define the architecture blueprint, clear timeline, and milestone costs.",
    accent: "#14B8A6",
  },
  {
    number: "3",
    title: "3. Deliver",
    desc: "We build, test, and verify production increments with regular demos.",
    accent: "#3B82F6",
  },
  {
    number: "4",
    title: "4. Support",
    desc: "We stay close after launch with monitoring, SLAs, and iteration.",
    accent: "#14B8A6",
  },
];
