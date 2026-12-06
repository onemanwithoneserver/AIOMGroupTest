import { useState } from "react";
import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import type { PageView } from "../../components/store/useAppStore";
import {
  leadershipHeader,
  teamMembers,
  type LeadershipSectionProps,
  type TeamLeaderItem,
} from "./data";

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
        aria-label="LinkedIn"
        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-slate-900/12 bg-white text-[#0a66c2] shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:-translate-y-0.5 hover:-translate-y-1 hover:scale-110 hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white hover:shadow-[0_8px_24px_rgba(10,102,194,0.5)] dark:border-white/15 dark:bg-slate-800"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      </a>

      <a
        href="#contact"
        onClick={handleContactClick}
        aria-label="X (Twitter)"
        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-slate-900/12 bg-white text-[#0f172a] shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:-translate-y-0.5 hover:-translate-y-1 hover:scale-110 hover:border-black hover:bg-black hover:text-white hover:shadow-[0_8px_24px_rgba(0,0,0,0.45)] dark:border-white/15 dark:bg-slate-800 dark:text-slate-100"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>

      <a
        href="#contact"
        onClick={handleContactClick}
        aria-label="GitHub"
        className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-slate-900/12 bg-white text-[#181717] shadow-[0_2px_8px_rgba(15,23,42,0.06)] transition-all duration-300 group-hover:-translate-y-0.5 hover:-translate-y-1 hover:scale-110 hover:border-[#24292e] hover:bg-[#24292e] hover:text-white hover:shadow-[0_8px_24px_rgba(36,41,46,0.5)] dark:border-white/15 dark:bg-slate-800 dark:text-slate-100"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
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
      {/* Animated dashed orbital ring on hover */}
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

      {/* Avatar circle */}
      <div
        className="flex h-full w-full items-center justify-center rounded-full border-4 border-white text-[2.2rem] font-extrabold text-white shadow-[0_10px_28px_rgba(16,185,129,0.22)] transition-transform duration-400 group-hover:scale-[1.06] dark:border-[#1f2937]"
        style={{
          background: member.avatarBg,
        }}
      >
        {member.initials}
      </div>

      {/* Orbiting / Jumping 3D Colored Badge with White Icon */}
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
            bgGradient={
              isPen
                ? "linear-gradient(140deg,#C4B5FD 0%,#7C3AED 52%,#3B0764 100%)"
                : undefined
            }
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function LeadershipDesktopCard({
  member,
  delay,
  onNavigate,
}: {
  member: TeamLeaderItem;
  delay: number;
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <ScrollReveal delay={delay}>
      <motion.article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{
          y: -8,
          scale: 1.015,
          boxShadow: member.hoverShadow,
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="group liquid-glass relative flex h-full flex-col items-center rounded-[8px] px-7 pt-9 pb-7 text-center"
        style={{
          borderTopWidth: "2px",
          borderTopColor: member.borderTopColor,
          zIndex: isHovered ? 30 : 1,
        }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[8px]">
          <div
            className="absolute inset-x-0 top-0 z-10 h-[3px] origin-center scale-x-0 opacity-0 transition-all duration-400 group-hover:scale-x-100 group-hover:opacity-100"
            style={{ background: member.topBeamGradient }}
          />
        </div>

        <ProfileOrbitAvatar member={member} isHovered={isHovered} />

        <h3 className="mb-1.5 font-display text-[1.35rem] font-extrabold tracking-[-0.015em] text-[#0F172A] dark:text-white">
          {member.name}
        </h3>

        <div
          className="mb-4 inline-block text-[0.95rem] font-bold transition-all duration-300 group-hover:-translate-y-0.5 group-hover:tracking-[0.04em]"
          style={{ color: member.avatarColor }}
        >
          {member.role}
        </div>

        <p className="px-1 text-[0.92rem] leading-[1.65] text-[#334155] transition-colors duration-300 group-hover:text-[#0F172A] dark:text-slate-200 dark:group-hover:text-white">
          {member.bio}
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-1.5">
          {member.focusAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-[#CBD5E1]/75 bg-white/85 px-3 py-1 text-[11.5px] font-semibold text-[#334155] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
            >
              {area}
            </span>
          ))}
        </div>

        <TeamSocialButtons onNavigate={onNavigate} />
      </motion.article>
    </ScrollReveal>
  );
}

export default function LeadershipDesktop({
  onNavigate,
}: LeadershipSectionProps) {
  return (
    <section
      id="leadership"
      className="relative overflow-x-clip border-t border-[#E1E9F5] bg-[#F7FAFE] py-20 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-12 h-72 w-72 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-12 -bottom-24 h-72 w-72 rounded-full bg-[#A78BFA]/15 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="mx-auto mb-12 max-w-[720px] text-center">
          <div className="mx-auto mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A] shadow-xs dark:border-slate-700 dark:bg-slate-800/90 dark:text-sky-300">
            <Icon3D name="users" size={24} rounded="full" />
            <span>{leadershipHeader.badge}</span>
          </div>

          <h2 className="mb-3 flex items-center justify-center gap-[15px] font-display text-[3rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            <motion.span
              animate={{
                scale: [1, 1.35, 1],
                rotate: [0, 18, 0],
                opacity: [0.55, 1, 0.55],
              }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block text-[1.5rem]"
            >
              ✨
            </motion.span>
            <span>
              {leadershipHeader.titlePrefix}{" "}
              <span className="relative inline-block text-[#2563EB] dark:text-blue-400">
                {leadershipHeader.titleHighlight}
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-x-0 bottom-0 h-[6px] -rotate-2 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #2563eb, #38bdf8, #818cf8, #2563eb)",
                    backgroundSize: "200% 100%",
                  }}
                />
              </span>
            </span>
            <motion.span
              animate={{
                scale: [1, 1.35, 1],
                rotate: [0, 18, 0],
                opacity: [0.55, 1, 0.55],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.4,
              }}
              className="inline-block text-[1.5rem]"
            >
              ✨
            </motion.span>
          </h2>

          <p className="text-[15.5px] leading-[1.68] text-[#475569] dark:text-slate-300">
            {leadershipHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-3 gap-6">
          {teamMembers.map((member, idx) => (
            <LeadershipDesktopCard
              key={member.id}
              member={member}
              delay={idx * 0.1}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
