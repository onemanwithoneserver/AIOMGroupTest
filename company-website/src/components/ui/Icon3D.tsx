export type Icon3DName =
  | "spark"
  | "agent"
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
  | "call"
  | "crown"
  | "star"
  | "rocket"
  | "users"
  | "hospital"
  | "ehr"
  | "video"
  | "pharmacy"
  | "lims"
  | "network"
  | "lock"
  | "chart";

interface Icon3DProps {
  name: Icon3DName;
  size?: number;
  rounded?: "4px" | "8px" | "full";
  hoverGradient?: string;
  bgGradient?: string;
  glowColor?: string;
  className?: string;
}

const ICON_GRADIENTS: Record<Icon3DName, [string, string, string]> = {
  spark: ["#67E8F9", "#2563EB", "#1E1B4B"],
  agent: ["#67E8F9", "#0D9488", "#1E3A8A"],
  eye: ["#5EEAD4", "#0D9488", "#134E4A"],
  flag: ["#6EE7B7", "#059669", "#064E3B"],
  shield: ["#7DD3FC", "#0284C7", "#0C4A6E"],
  code: ["#A5B4FC", "#4F46E5", "#1E1B4B"],
  cloud: ["#67E8F9", "#0EA5E9", "#0369A1"],
  phone: ["#5EEAD4", "#14B8A6", "#115E59"],
  browser: ["#93C5FD", "#2563EB", "#1E3A8A"],
  pen: ["#F9A8D4", "#EC4899", "#831843"],
  database: ["#C4B5FD", "#7C3AED", "#3B0764"],
  heart: ["#FDA4AF", "#F43F5E", "#881337"],
  building: ["#6EE7B7", "#10B981", "#064E3B"],
  government: ["#67E8F9", "#0891B2", "#164E63"],
  card: ["#93C5FD", "#3B82F6", "#1D4ED8"],
  cart: ["#FDE68A", "#F59E0B", "#92400E"],
  education: ["#5EEAD4", "#0F766E", "#134E4A"],
  mail: ["#93C5FD", "#2563EB", "#1E3A8A"],
  location: ["#6EE7B7", "#10B981", "#064E3B"],
  call: ["#5EEAD4", "#0D9488", "#115E59"],
  crown: ["#FDE047", "#3B82F6", "#1E3A8A"],
  star: ["#7DD3FC", "#2563EB", "#1E3A8A"],
  rocket: ["#6EE7B7", "#10B981", "#065F46"],
  users: ["#93C5FD", "#2563EB", "#1E3A8A"],
  hospital: ["#7DD3FC", "#2563EB", "#1E3A8A"],
  ehr: ["#5EEAD4", "#0D9488", "#115E59"],
  video: ["#C4B5FD", "#7C3AED", "#4C1D95"],
  pharmacy: ["#F9A8D4", "#EC4899", "#9D174D"],
  lims: ["#FDE68A", "#F59E0B", "#92400E"],
  network: ["#C4B5FD", "#7C3AED", "#3B0764"],
  lock: ["#FDBA74", "#EA580C", "#7C2D12"],
  chart: ["#F9A8D4", "#DB2777", "#831843"],
};

export function Icon3D({
  name,
  size = 44,
  rounded = "8px",
  hoverGradient,
  bgGradient,
  glowColor,
  className = "",
}: Icon3DProps) {
  const [c1, c2, c3] = ICON_GRADIENTS[name];
  const glyphSize = Math.round(size * 0.52);
  const shadowColor = glowColor ?? `${c2}70`;
  const radiusClass =
    rounded === "full"
      ? "rounded-full"
      : rounded === "4px"
        ? "rounded-[4px]"
        : "rounded-[8px]";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:scale-[1.07] ${radiusClass} ${className}`}
      style={{
        width: size,
        height: size,
        background:
          bgGradient ??
          `linear-gradient(140deg, ${c1} 0%, ${c2} 52%, ${c3} 100%)`,
        boxShadow: `0 10px 22px -6px ${shadowColor}, 0 2px 6px -1px rgba(15,23,42,0.18), inset 0 2px 2px rgba(255,255,255,0.62), inset 0 -3px 5px rgba(0,0,0,0.28), inset 1px 0 1px rgba(255,255,255,0.35)`,
        border: "1px solid rgba(255, 255, 255, 0.36)",
      }}
      aria-hidden="true"
    >
      {hoverGradient && (
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: hoverGradient }}
        />
      )}

      {/* Blender-style top-left softbox specular reflection dome */}
      <span
        className="pointer-events-none absolute -top-1/4 -left-1/4 h-3/4 w-3/4 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.12) 48%, rgba(255,255,255,0) 74%)",
        }}
      />

      {/* Crisp top glass rim */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[44%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* Bottom ambient bounce rim light */}
      <span
        className="pointer-events-none absolute inset-x-1 bottom-0 h-[24%] rounded-full"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, ${c1}55 0%, transparent 72%)`,
        }}
      />

      <svg
        width={glyphSize}
        height={glyphSize}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 transition-transform duration-300 group-hover:scale-105"
        style={{
          filter:
            "drop-shadow(0 2px 3px rgba(0,0,0,0.26)) drop-shadow(0 0 6px rgba(255,255,255,0.24))",
        }}
      >
        {renderWhiteIconPath(name)}
      </svg>
    </span>
  );
}

function renderWhiteIconPath(name: Icon3DName) {
  const stroke = "#FFFFFF";
  const fill = "#FFFFFF";

  switch (name) {
    case "spark":
    case "agent":
      return (
        <>
          {/* Neural node antenna */}
          <path d="M12 2.4V5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="12" cy="2.3" r="1.35" fill={fill} />
          {/* Side audio / sensor pods */}
          <path
            d="M3.2 10.6V14.4M20.8 10.6V14.4"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Rounded AI agent head & visor */}
          <rect
            x="4.8"
            y="5.2"
            width="14.4"
            height="14.2"
            rx="4.8"
            fill={fill}
            fillOpacity="0.24"
            stroke={stroke}
            strokeWidth="1.9"
          />
          {/* Inner dark visor glass */}
          <rect
            x="6.8"
            y="8.2"
            width="10.4"
            height="8.4"
            rx="3.1"
            fill="#07152E"
            fillOpacity="0.58"
            stroke={stroke}
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />
          {/* Expressive glowing AI agent eyes */}
          <path
            d="M8.7 12C9 11.15 10.1 11.15 10.4 12"
            stroke={stroke}
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          <path
            d="M13.6 12C13.9 11.15 15 11.15 15.3 12"
            stroke={stroke}
            strokeWidth="1.85"
            strokeLinecap="round"
          />
          {/* Friendly agent smile */}
          <path
            d="M10.4 14.2C10.9 14.95 13.1 14.95 13.6 14.2"
            stroke={stroke}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </>
      );
    case "eye":
      return (
        <>
          <path
            d="M2.5 12C4.6 7.8 8 5.5 12 5.5C16 5.5 19.4 7.8 21.5 12C19.4 16.2 16 18.5 12 18.5C8 18.5 4.6 16.2 2.5 12Z"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3" fill={fill} />
        </>
      );
    case "flag":
      return (
        <>
          <path d="M5 4V20.5" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
          <path
            d="M5 4.5H18L15.4 9L18 13.5H5V4.5Z"
            fill={fill}
            fillOpacity="0.25"
            stroke={stroke}
            strokeWidth="2"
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
            fillOpacity="0.22"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9.2 12.2L11.2 14.2L15 10.2"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case "code":
      return (
        <path
          d="M8.5 8L4 12L8.5 16M15.5 8L20 12L15.5 16M13.5 6L10.5 18"
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "cloud":
      return (
        <path
          d="M7 18.5H17.2C19.6 18.5 21.5 16.6 21.5 14.3C21.5 12.1 19.9 10.3 17.7 10.1C17 7 14.2 4.8 10.9 4.8C7.1 4.8 4 7.8 4 11.6C4 11.9 4 12.2 4.1 12.5C2.8 13.1 2 14.4 2 15.8C2 17.3 3.3 18.5 4.8 18.5H7Z"
          fill={fill}
          fillOpacity="0.22"
          stroke={stroke}
          strokeWidth="2"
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
            rx="2.5"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="2"
          />
          <path d="M10.5 18H13.5" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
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
            rx="2.5"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="2"
          />
          <path d="M3 9H21" stroke={stroke} strokeWidth="2" />
          <circle cx="6.5" cy="6.5" r="1" fill={fill} />
          <circle cx="9.5" cy="6.5" r="1" fill={fill} />
        </>
      );
    case "pen":
      return (
        <path
          d="M15.5 4.5L19.5 8.5L8.5 19.5H4.5V15.5L15.5 4.5Z"
          fill={fill}
          fillOpacity="0.24"
          stroke={stroke}
          strokeWidth="2"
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
            fillOpacity="0.28"
            stroke={stroke}
            strokeWidth="2"
          />
          <path
            d="M4.5 6V18C4.5 19.7 7.9 21 12 21C16.1 21 19.5 19.7 19.5 18V6"
            stroke={stroke}
            strokeWidth="2"
          />
          <path d="M4.5 12C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12" stroke={stroke} strokeWidth="2" />
        </>
      );
    case "heart":
      return (
        <path
          d="M12 20.2C12 20.2 4 15.1 4 9.2C4 6.6 6 4.5 8.5 4.5C10.1 4.5 11.4 5.3 12 6.5C12.6 5.3 13.9 4.5 15.5 4.5C18 4.5 20 6.6 20 9.2C20 15.1 12 20.2 12 20.2Z"
          fill={fill}
          fillOpacity="0.25"
          stroke={stroke}
          strokeWidth="2"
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
            rx="2"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="2"
          />
          <path
            d="M8.5 8H10.5M13.5 8H15.5M8.5 12H10.5M13.5 12H15.5M10.5 20.5V16.5H13.5V20.5"
            stroke={stroke}
            strokeWidth="2"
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
            fillOpacity="0.28"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M6 11V17.5M10 11V17.5M14 11V17.5M18 11V17.5M3.5 20H20.5"
            stroke={stroke}
            strokeWidth="2"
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
            rx="2.5"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="2"
          />
          <path d="M3 10H21M7 15H11" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "cart":
      return (
        <>
          <path
            d="M3.5 5H6L8.2 14.8C8.4 15.6 9.1 16.2 10 16.2H17.5C18.4 16.2 19.1 15.6 19.3 14.8L20.5 8.5H7"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="19.5" r="1.4" fill={fill} />
          <circle cx="17.5" cy="19.5" r="1.4" fill={fill} />
        </>
      );
    case "education":
      return (
        <>
          <path
            d="M2.5 9.5L12 5L21.5 9.5L12 14L2.5 9.5Z"
            fill={fill}
            fillOpacity="0.26"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 11.5V16.2C6.5 17.5 9 19 12 19C15 19 17.5 17.5 17.5 16.2V11.5"
            stroke={stroke}
            strokeWidth="2"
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
            rx="2.5"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="2"
          />
          <path d="M4.5 7L12 12.5L19.5 7" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    case "location":
      return (
        <>
          <path
            d="M12 21C12 21 18.5 15.2 18.5 10C18.5 6.4 15.6 3.5 12 3.5C8.4 3.5 5.5 6.4 5.5 10C5.5 15.2 12 21 12 21Z"
            fill={fill}
            fillOpacity="0.22"
            stroke={stroke}
            strokeWidth="2"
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
          fillOpacity="0.24"
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      );
    case "crown":
      return (
        <path
          d="M3.5 17.5L2.5 7.5L7.8 11.5L12 5.5L16.2 11.5L21.5 7.5L20.5 17.5H3.5ZM4.5 19.8H19.5"
          fill={fill}
          fillOpacity="0.28"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "star":
      return (
        <path
          d="M12 3.5L14.6 8.8L20.5 9.6L16.2 13.8L17.2 19.6L12 16.9L6.8 19.6L7.8 13.8L3.5 9.6L9.4 8.8L12 3.5Z"
          fill={fill}
          fillOpacity="0.3"
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      );
    case "rocket":
      return (
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M15.1 3.2C17.8 2.6 20.5 3.1 21 3.6C21.5 4.1 22 6.8 21.4 9.5C20.7 12.4 18.6 14.9 15.8 16.5L15.1 20.1C15 20.5 14.7 20.8 14.3 20.9C14 21 13.6 20.9 13.3 20.6L10.9 18.2L9.3 18.6C8.9 18.7 8.4 18.6 8.1 18.3L5.7 15.9C5.4 15.6 5.3 15.1 5.4 14.7L5.8 13.1L3.4 10.7C3.1 10.4 3 10 3.1 9.7C3.2 9.3 3.5 9 3.9 8.9L7.5 8.2C9.1 5.4 11.6 3.9 15.1 3.2ZM16.8 9.2C17.7 9.2 18.4 8.5 18.4 7.6C18.4 6.7 17.7 6 16.8 6C15.9 6 15.2 6.7 15.2 7.6C15.2 8.5 15.9 9.2 16.8 9.2Z"
          fill={fill}
        />
      );
    case "users":
      return (
        <>
          <circle cx="9.5" cy="8.5" r="3" fill={fill} fillOpacity="0.25" stroke={stroke} strokeWidth="2" />
          <path d="M4 19C4 16 6.5 14 9.5 14C12.5 14 15 16 15 19" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <circle cx="16.5" cy="9.5" r="2.2" stroke={stroke} strokeWidth="1.9" />
          <path d="M16.5 14.5C18.5 14.8 20 16.4 20 18.5" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
        </>
      );
    case "hospital":
      return (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2.5" fill={fill} fillOpacity="0.2" stroke={stroke} strokeWidth="2" />
          <path d="M12 8V16M8 12H16" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    case "ehr":
      return (
        <>
          <path
            d="M7 3.5H14.5L18.5 7.5V20.5H7C5.9 20.5 5 19.6 5 18.5V5.5C5 4.4 5.9 3.5 7 3.5Z"
            fill={fill}
            fillOpacity="0.2"
            stroke={stroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M9 12H15M9 15.5H13" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "video":
      return (
        <>
          <rect x="3.5" y="6.5" width="12" height="11" rx="2" fill={fill} fillOpacity="0.22" stroke={stroke} strokeWidth="2" />
          <path d="M15.5 10.2L20.5 7.5V16.5L15.5 13.8V10.2Z" fill={fill} fillOpacity="0.22" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
        </>
      );
    case "pharmacy":
      return (
        <path
          d="M14.5 4.5C16.7 2.3 20.2 5.8 18 8L9.5 16.5C7.3 18.7 3.8 15.2 6 13L14.5 4.5ZM9.5 9.5L13 13"
          fill={fill}
          fillOpacity="0.22"
          stroke={stroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case "lims":
      return (
        <>
          <path
            d="M9.5 4.5H14.5M10.5 4.5V9.5L6.5 17.5C5.9 18.7 6.8 20 8.1 20H15.9C17.2 20 18.1 18.7 17.5 17.5L13.5 9.5V4.5"
            fill={fill}
            fillOpacity="0.22"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    case "network":
      return (
        <>
          <circle cx="12" cy="5.5" r="2.2" fill={fill} />
          <circle cx="6" cy="18" r="2.2" fill={fill} />
          <circle cx="18" cy="18" r="2.2" fill={fill} />
          <path d="M12 7.7V12M12 12L7 16.5M12 12L17 16.5" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "lock":
      return (
        <>
          <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill={fill} fillOpacity="0.22" stroke={stroke} strokeWidth="2" />
          <path d="M8 10.5V7.5C8 5.3 9.8 3.5 12 3.5C14.2 3.5 16 5.3 16 7.5V10.5" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case "chart":
      return (
        <path
          d="M4 18.5L9.5 13L13.5 16.5L20 9.5M16 9.5H20V13.5"
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
  }
}
