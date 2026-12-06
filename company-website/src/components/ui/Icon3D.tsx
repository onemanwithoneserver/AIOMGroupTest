import { useId } from "react";

export type Icon3DName =
  | "spark"
  | "eye"
  | "flag"
  | "shield"
  | "code"
  | "cloud"
  | "phone"
  | "browser"
  | "pen"
  | "database"
  | "heart"
  | "building"
  | "government"
  | "card"
  | "cart"
  | "education"
  | "mail"
  | "location"
  | "call";

interface Icon3DProps {
  name: Icon3DName;
  size?: number;
  className?: string;
}

const ICON_GRADIENTS: Record<Icon3DName, [string, string, string]> = {
  spark: ["#60A5FA", "#2563EB", "#1E3A8A"],
  eye: ["#2DD4BF", "#0F766E", "#115E59"],
  flag: ["#34D399", "#047857", "#064E3B"],
  shield: ["#38BDF8", "#0284C7", "#0369A1"],
  code: ["#818CF8", "#4F46E5", "#312E81"],
  cloud: ["#38BDF8", "#0EA5E9", "#0369A1"],
  phone: ["#2DD4BF", "#0D9488", "#115E59"],
  browser: ["#60A5FA", "#1D4ED8", "#1E40AF"],
  pen: ["#F472B6", "#DB2777", "#9D174D"],
  database: ["#A78BFA", "#7C3AED", "#5B21B6"],
  heart: ["#FB7185", "#E11D48", "#9F1239"],
  building: ["#34D399", "#059669", "#065F46"],
  government: ["#22D3EE", "#0891B2", "#155E75"],
  card: ["#60A5FA", "#2563EB", "#1D4ED8"],
  cart: ["#FBBF24", "#D97706", "#92400E"],
  education: ["#2DD4BF", "#0F766E", "#134E4A"],
  mail: ["#60A5FA", "#1D4ED8", "#1E3A8A"],
  location: ["#34D399", "#047857", "#064E3B"],
  call: ["#2DD4BF", "#0F766E", "#115E59"],
};

export function Icon3D({ name, size = 28, className = "" }: Icon3DProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `icon3d-${name}-${uid}`;
  const [c1, c2, c3] = ICON_GRADIENTS[name];

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${className}`}
      style={{
        width: size,
        height: size,
        filter: `drop-shadow(0 6px 10px ${c2}38)`,
      }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={c1} />
            <stop offset="52%" stopColor={c2} />
            <stop offset="100%" stopColor={c3} />
          </linearGradient>
        </defs>

        {renderIconPath(name, gradId)}
      </svg>
    </span>
  );
}

function renderIconPath(name: Icon3DName, gradId: string) {
  const fill = `url(#${gradId})`;
  const stroke = `url(#${gradId})`;

  switch (name) {
    case "spark":
      return (
        <>
          <path
            d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
            fill={fill}
            fillOpacity="0.22"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" fill={fill} />
        </>
      );
    case "eye":
      return (
        <>
          <path
            d="M2.5 12C4.6 7.8 8 5.5 12 5.5C16 5.5 19.4 7.8 21.5 12C19.4 16.2 16 18.5 12 18.5C8 18.5 4.6 16.2 2.5 12Z"
            fill={fill}
            fillOpacity="0.18"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3" fill={fill} />
        </>
      );
    case "flag":
      return (
        <>
          <path
            d="M5 4V21"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M5 4.5H17.5L15 9L17.5 13.5H5V4.5Z"
            fill={fill}
            fillOpacity="0.24"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </>
      );
    case "shield":
      return (
        <>
          <path
            d="M12 3L19.5 6V11.5C19.5 16.2 16.3 19.8 12 21.5C7.7 19.8 4.5 16.2 4.5 11.5V6L12 3Z"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 12.2L11.2 14.2L15 10.2"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case "code":
      return (
        <>
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="4"
            fill={fill}
            fillOpacity="0.16"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <path
            d="M9 9.5L6.5 12L9 14.5M15 9.5L17.5 12L15 14.5M13 8.5L11 15.5"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case "cloud":
      return (
        <path
          d="M7 18.5H17.2C19.6 18.5 21.5 16.6 21.5 14.3C21.5 12.1 19.9 10.3 17.7 10.1C17 7 14.2 4.8 10.9 4.8C7.1 4.8 4 7.8 4 11.6C4 11.9 4 12.2 4.1 12.5C2.8 13.1 2 14.4 2 15.8C2 17.3 3.3 18.5 4.8 18.5H7Z"
          fill={fill}
          fillOpacity="0.22"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      );
    case "phone":
      return (
        <>
          <rect
            x="6.5"
            y="2.5"
            width="11"
            height="19"
            rx="3"
            fill={fill}
            fillOpacity="0.18"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <path d="M10.5 18H13.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case "browser":
      return (
        <>
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="3"
            fill={fill}
            fillOpacity="0.18"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <path d="M3 9H21" stroke={stroke} strokeWidth="1.8" />
          <circle cx="6.5" cy="6.5" r="0.9" fill={fill} />
          <circle cx="9.5" cy="6.5" r="0.9" fill={fill} />
        </>
      );
    case "pen":
      return (
        <path
          d="M15.5 4.5L19.5 8.5L8.5 19.5H4.5V15.5L15.5 4.5Z"
          fill={fill}
          fillOpacity="0.22"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      );
    case "database":
      return (
        <>
          <ellipse
            cx="12"
            cy="6"
            rx="7.5"
            ry="3"
            fill={fill}
            fillOpacity="0.24"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <path
            d="M4.5 6V18C4.5 19.7 7.9 21 12 21C16.1 21 19.5 19.7 19.5 18V6"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <path
            d="M4.5 12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12"
            stroke={stroke}
            strokeWidth="1.8"
          />
        </>
      );
    case "heart":
      return (
        <path
          d="M12 20.2C12 20.2 4 15.1 4 9.2C4 6.6 6 4.5 8.5 4.5C10.1 4.5 11.4 5.3 12 6.5C12.6 5.3 13.9 4.5 15.5 4.5C18 4.5 20 6.6 20 9.2C20 15.1 12 20.2 12 20.2Z"
          fill={fill}
          fillOpacity="0.22"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      );
    case "building":
      return (
        <>
          <rect
            x="4.5"
            y="3.5"
            width="15"
            height="17"
            rx="2.5"
            fill={fill}
            fillOpacity="0.18"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <path
            d="M8.5 8H10.5M13.5 8H15.5M8.5 12H10.5M13.5 12H15.5M10.5 20.5V16.5H13.5V20.5"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      );
    case "government":
      return (
        <>
          <path
            d="M3.5 8.5L12 3.5L20.5 8.5H3.5Z"
            fill={fill}
            fillOpacity="0.24"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M6 11V17.5M10 11V17.5M14 11V17.5M18 11V17.5M3.5 20H20.5"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      );
    case "card":
      return (
        <>
          <rect
            x="3"
            y="5.5"
            width="18"
            height="13"
            rx="3"
            fill={fill}
            fillOpacity="0.18"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <path d="M3 10H21M7 15H11" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        </>
      );
    case "cart":
      return (
        <>
          <path
            d="M3.5 5H6L8.2 14.8C8.4 15.6 9.1 16.2 10 16.2H17.5C18.4 16.2 19.1 15.6 19.3 14.8L20.5 8.5H7"
            fill={fill}
            fillOpacity="0.18"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="19.5" r="1.3" fill={fill} />
          <circle cx="17.5" cy="19.5" r="1.3" fill={fill} />
        </>
      );
    case "education":
      return (
        <>
          <path
            d="M2.5 9.5L12 5L21.5 9.5L12 14L2.5 9.5Z"
            fill={fill}
            fillOpacity="0.24"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 11.5V16.2C6.5 17.5 9 19 12 19C15 19 17.5 17.5 17.5 16.2V11.5"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      );
    case "mail":
      return (
        <>
          <rect
            x="3"
            y="5.5"
            width="18"
            height="13"
            rx="3"
            fill={fill}
            fillOpacity="0.18"
            stroke={stroke}
            strokeWidth="1.8"
          />
          <path
            d="M4.5 7L12 12.5L19.5 7"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case "location":
      return (
        <>
          <path
            d="M12 21C12 21 18.5 15.2 18.5 10C18.5 6.4 15.6 3.5 12 3.5C8.4 3.5 5.5 6.4 5.5 10C5.5 15.2 12 21 12 21Z"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10" r="2.5" fill={fill} />
        </>
      );
    case "call":
      return (
        <path
          d="M6.5 4.5H9.5L11 8.5L9 10C10.1 12.2 11.8 13.9 14 15L15.5 13L19.5 14.5V17.5C19.5 18.6 18.6 19.5 17.5 19.5C10.3 19.1 4.9 13.7 4.5 6.5C4.5 5.4 5.4 4.5 6.5 4.5Z"
          fill={fill}
          fillOpacity="0.22"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      );
  }
}
