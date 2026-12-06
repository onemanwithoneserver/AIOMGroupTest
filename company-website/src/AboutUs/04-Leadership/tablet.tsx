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
import { ProfileOrbitAvatar, TeamSocialButtons } from "./desktop";

function LeadershipTabletCard({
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
        onClick={() => setIsHovered((prev) => !prev)}
        whileHover={{ y: -6 }}
        className="group liquid-glass relative flex h-full cursor-pointer flex-col items-center rounded-[10px] px-7 pt-9 pb-7 text-center"
        style={{
          borderTopWidth: "2px",
          borderTopColor: member.borderTopColor,
          zIndex: isHovered ? 30 : 1,
        }}
      >
        <ProfileOrbitAvatar
          member={member}
          isHovered={isHovered}
          size={100}
          badgeSize={32}
        />

        <h3 className="mb-1.5 font-display text-[1.3rem] font-extrabold tracking-[-0.015em] text-[#0F172A] dark:text-white">
          {member.name}
        </h3>

        <div
          className="mb-4 inline-block text-[0.9rem] font-bold"
          style={{ color: member.avatarColor }}
        >
          {member.role}
        </div>

        <p className="text-[0.9rem] leading-[1.65] text-[#334155] dark:text-slate-200">
          {member.bio}
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {member.focusAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-[#CBD5E1]/75 bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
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

export default function LeadershipTablet({
  onNavigate,
}: LeadershipSectionProps) {
  return (
    <section
      id="leadership"
      className="relative overflow-x-clip border-t border-[#E1E9F5] bg-[#F7FAFE] py-16 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto max-w-[960px] px-7">
        <ScrollReveal className="mx-auto mb-10 max-w-[660px] text-center">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-4 py-1.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-sky-300">
            <Icon3D name="users" size={22} rounded="full" />
            <span>{leadershipHeader.badge}</span>
          </div>

          <h2 className="mb-3 flex items-center justify-center gap-3 font-display text-[2.4rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            <span className="text-[1.35rem]">✨</span>
            <span>
              {leadershipHeader.titlePrefix}{" "}
              <span className="relative inline-block text-[#2563EB] dark:text-blue-400">
                {leadershipHeader.titleHighlight}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[5px] -rotate-2 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #2563eb, #38bdf8, #818cf8, #2563eb)",
                  }}
                />
              </span>
            </span>
            <span className="text-[1.35rem]">✨</span>
          </h2>

          <p className="text-[14.5px] leading-[1.65] text-[#475569] dark:text-slate-300">
            {leadershipHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-6">
          {teamMembers.map((member, idx) => (
            <LeadershipTabletCard
              key={member.id}
              member={member}
              delay={idx * 0.08}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
