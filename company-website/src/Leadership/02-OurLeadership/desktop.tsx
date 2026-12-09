import { useState } from "react";
import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { Icon3D } from "../../components/ui/Icon3D";
import type { PageView } from "../../components/store/useAppStore";
import {
  ProfileOrbitAvatar,
  TeamSocialButtons,
  type TeamLeaderItem,
} from "../components/LeaderCardParts";
import {
  leadershipHeader,
  leadershipMembers,
  type LeadershipSectionProps,
} from "./data";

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

export default function OurLeadershipDesktop({
  onNavigate,
}: LeadershipSectionProps) {
  return (
    <section
      id="our-leadership"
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

          <h2 className="mb-3 flex items-center justify-center font-display text-[3rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            <span>
              {leadershipHeader.titlePrefix}{" "}
              <span className="relative inline-block text-[#2563EB] dark:text-blue-400">
                {leadershipHeader.titleHighlight}
                <motion.span
                  aria-hidden="true"
                  animate={{ opacity: [0.65, 1, 0.65] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-x-0 bottom-0 h-[6px] -rotate-2 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #2563eb, #38bdf8, #818cf8, #2563eb)",
                    backgroundSize: "200% 100%",
                  }}
                />
              </span>
            </span>
          </h2>

          <p className="text-[15.5px] leading-[1.68] text-[#475569] dark:text-slate-300">
            {leadershipHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-3 gap-6">
          {leadershipMembers.map((member, idx) => (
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
