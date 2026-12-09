export interface DeliveryStep {
  number: string;
  title: string;
  desc: string;
}

export const deliveryProcessHeader = {
  eyebrow: "Delivery Methodology",
  headlineLead: "How we take projects",
  headlineAccent: "to production",
  subtitle:
    "Every AIOM engagement follows a transparent four-phase cadence from architecture blueprint to long-term operational support.",
};

export const deliverySteps: DeliveryStep[] = [
  {
    number: "01",
    title: "Discovery & Architecture",
    desc: "Technical workshops with solutions architects to map workflows, compliance requirements, and integration boundaries.",
  },
  {
    number: "02",
    title: "Iterative Engineering",
    desc: "Two-week sprints delivering working software with peer code reviews, automated CI checks, and staging previews.",
  },
  {
    number: "03",
    title: "Security & QA Verification",
    desc: "End-to-end automated regression testing, load benchmarking, vulnerability scans, and UAT sign-off.",
  },
  {
    number: "04",
    title: "Launch & Managed CoE",
    desc: "Zero-downtime rollout, observability dashboards, team handover, and optional SLA-backed production support.",
  },
];
