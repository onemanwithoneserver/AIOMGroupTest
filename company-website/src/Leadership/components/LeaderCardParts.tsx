import { motion } from "motion/react";
import { Icon3D } from "../../components/ui/Icon3D";
import type { PageView } from "../../components/store/useAppStore";

export interface TeamLeaderItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  bio: string;
  focusAreas: string[];
  theme: "blue" | "green" | "purple";
  avatarBg: string;
  avatarColor: string;
  borderTopColor: string;
  hoverBorderColor: string;
  hoverShadow: string;
  topBeamGradient: string;
  badgeIcon: "crown" | "rocket" | "code" | "pen";
}

export function TeamSocialButtons({
  onNavigate,
}: {
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  function handleContactClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate("contact");
  }

  return (
    <div className="mt-auto flex items-center justify-center gap-3 pt-7">
      <a
        href="#contact"
        onClick={handleContactClick}
        aria-label="Connect via Contact"
        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-slate-900/12 bg-white text-[#0a66c2] shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:-translate-y-0.5 hover:-translate-y-1 hover:scale-110 hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white hover:shadow-[0_8px_24px_rgba(10,102,194,0.5)] dark:border-white/15 dark:bg-slate-800"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      </a>
    </div>
  );
}

export function ProfileOrbitAvatar({
  member,
  isHovered,
  size = 110,
  badgeSize = 36,
}: {
  member: TeamLeaderItem;
  isHovered: boolean;
  size?: number;
  badgeSize?: number;
}) {
  const isRocket = member.badgeIcon === "rocket";
  const isCrown = member.badgeIcon === "crown";
  const isCode = member.badgeIcon === "code";
  const isPen = member.badgeIcon === "pen";
  const isCompact = size < 105;

  const orbitAnimate = isHovered
    ? isRocket
      ? { rotate: [0, -360] }
      : isCrown
        ? isCompact
          ? {
              x: [0, 12, -30, -30, 0],
              y: [0, -38, -78, -78, 0],
            }
          : {
              x: [0, 16, -37, -37, 0],
              y: [0, -46, -96, -96, 0],
            }
        : isPen
          ? isCompact
            ? {
                x: [0, 10, -10, 8, 0],
                y: [0, -12, 8, -8, 0],
                rotate: [0, 8, -8, 6, 0],
              }
            : {
                x: [0, 18, -18, 12, 0],
                y: [0, -18, 10, -10, 0],
                rotate: [0, 10, -10, 6, 0],
              }
          : isCode
            ? isCompact
              ? {
                  x: [0, -65, 55, -50, 40, -20, 0],
                  y: [0, -90, 0, -120, 0, -60, 0],
                }
              : {
                  x: [0, -160, -360, -560, -360, -150, 0],
                  y: [0, -110, 14, -170, 10, -95, 0],
                }
            : { rotate: 0 }
    : { rotate: 0, x: 0, y: 0 };

  const orbitTransition = isHovered
    ? isCode
      ? {
          duration: 3,
          times: [0, 0.16, 0.34, 0.54, 0.72, 0.88, 1],
          ease: "easeInOut" as const,
        }
      : isPen
        ? {
            duration: 1.45,
            times: [0, 0.25, 0.5, 0.75, 1],
            ease: [0.22, 1, 0.36, 1] as const,
          }
        : isCrown
          ? {
              duration: 1.8,
              times: [0, 0.25, 0.5, 0.75, 1],
              ease: "easeInOut" as const,
            }
          : { duration: 1.35, ease: [0.22, 1, 0.36, 1] as const }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

  const badgeCounterAnimate = isHovered
    ? isRocket
      ? { scale: [1, 1.24, 1], rotate: [0, -45, 0] }
      : isCrown
        ? { scale: [1, 1.25, 1.38, 1.38, 1], rotate: [0, 12, -8, 6, 0] }
        : isPen
          ? { scale: [1, 1.12, 1.18, 1.12, 1], rotate: [0, 8, -8, 5, 0] }
          : isCode
            ? {
                scale: [1, 1.45, 1.15, 1.6, 1.15, 1.35, 1],
                rotate: [0, -18, 360, 342, 720, 705, 720],
              }
            : { rotate: 0, scale: 1 }
    : { rotate: 0, scale: 1 };

  return (
    <div
      className="relative mx-auto mb-6"
      style={{ width: size, height: size }}
    >
      <motion.div
        aria-hidden="true"
        animate={
          isHovered
            ? {
                opacity: [0, 1, 0.55],
                scale: [0.96, 1.1, 1.06],
                rotate: isRocket || isCrown ? [0, -360] : [0, 360],
              }
            : { opacity: 0, scale: 0.96, rotate: 0 }
        }
        transition={
          isHovered
            ? { duration: isCode ? 3 : 1.35, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0.3 }
        }
        className="pointer-events-none absolute -inset-2 rounded-full border border-dashed"
        style={{ borderColor: member.borderTopColor }}
      />
      <div
        className="flex h-full w-full items-center justify-center rounded-full border-4 border-white text-[2.2rem] font-extrabold text-white shadow-[0_10px_28px_rgba(16,185,129,0.22)] transition-transform duration-400 group-hover:scale-[1.06] dark:border-[#1f2937]"
        style={{
          background: member.avatarBg,
        }}
      >
        {member.initials}
      </div>
      <motion.div
        animate={orbitAnimate}
        transition={orbitTransition}
        className="pointer-events-none absolute inset-0 z-30"
      >
        <motion.div
          animate={badgeCounterAnimate}
          transition={orbitTransition}
          className="absolute -right-1 -bottom-1"
          style={
            isHovered && isRocket
              ? {
                  filter:
                    "drop-shadow(0 0 10px rgba(16, 185, 129, 0.8)) drop-shadow(0 0 18px rgba(245, 158, 11, 0.5))",
                }
              : isHovered && isCrown
                ? {
                    filter:
                      "drop-shadow(0 0 10px rgba(251, 191, 36, 0.75)) drop-shadow(0 4px 12px rgba(37, 99, 235, 0.45))",
                  }
                : isHovered
                  ? {
                      filter: "drop-shadow(0 0 10px rgba(139, 92, 246, 0.7))",
                    }
                  : undefined
          }
        >
          <Icon3D
            name={member.badgeIcon}
            size={badgeSize}
            rounded="full"
            bgGradient={isPen ? "#7C3AED" : undefined}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
