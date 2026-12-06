import {
  industriesServed,
  type IndustryItem,
} from "../../components/data/siteData";

export { industriesServed };

export const industriesHeader = {
  badge: "INDUSTRIES SERVED",
  headlineLead: "Powering",
  headlineAccent: "Every Sector",
  subtitle:
    "Deep domain expertise and purpose-built solutions across the industries that matter most to the global economy.",
};

export function IndustryOutlineIcon({
  icon,
  color,
}: {
  icon: IndustryItem["icon"];
  color: string;
}) {
  const shared = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "heart":
      return (
        <svg {...shared}>
          <path d="M12 20.5s-7-4.4-9-8.5C1.3 8.6 3.5 5 7 5c2 0 3.7 1 5 2.7C13.3 6 15 5 17 5c3.5 0 5.7 3.6 4 7-2 4.1-9 8.5-9 8.5z" />
        </svg>
      );
    case "building":
      return (
        <svg {...shared}>
          <path d="M4 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15" />
          <path d="M14 9h4a2 2 0 0 1 2 2v9" />
          <path d="M2 20h20" />
          <path d="M8 7h2M8 11h2M8 15h2M17 13h.01M17 16h.01" />
        </svg>
      );
    case "government":
      return (
        <svg {...shared}>
          <path d="M3 10h18" />
          <path d="M5 10v8M9 10v8M15 10v8M19 10v8" />
          <path d="M2 18h20" />
          <path d="M12 3l9 5H3l9-5z" />
        </svg>
      );
    case "card":
      return (
        <svg {...shared}>
          <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
          <path d="M2.5 10h19" />
          <path d="M6.5 15h4" />
        </svg>
      );
    case "cart":
      return (
        <svg {...shared}>
          <circle cx="9" cy="19" r="1.5" />
          <circle cx="17" cy="19" r="1.5" />
          <path d="M3 4h2.5l2.1 10.5a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.1L20.5 7H6.2" />
        </svg>
      );
    case "education":
      return (
        <svg {...shared}>
          <path d="M12 4L2 9l10 5 10-5-10-5z" />
          <path d="M6 11.2v4.6c0 1.7 2.7 3.2 6 3.2s6-1.5 6-3.2v-4.6" />
          <path d="M21 9.5V16" />
        </svg>
      );
  }
}
