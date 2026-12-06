import { useState } from "react";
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

function LeadershipMobileCard({
  member,
  delay,
  onNavigate,
}: {
  member: TeamLeaderItem;
  delay: number;
  onNavigate?: (page: PageView, hash?: string) => void;
}) {
  const [active, setActive] = useState(false);

  return (
    <ScrollReveal delay={delay}>
      <article
        onClick={() => setActive((prev) => !prev)}
        className="group liquid-glass relative flex cursor-pointer flex-col items-center rounded-[10px] px-6 pt-8 pb-6 text-center"
        style={{
          borderTopWidth: "2px",
          borderTopColor: member.borderTopColor,
          zIndex: active ? 30 : 1,
        }}
      >
        <ProfileOrbitAvatar
          member={member}
          isHovered={active}
          size={92}
          badgeSize={30}
        />

        <h3 className="mb-1.5 font-display text-[1.25rem] font-extrabold tracking-[-0.015em] text-[#0F172A] dark:text-white">
          {member.name}
        </h3>

        <div
          className="mb-3.5 inline-block text-[0.9rem] font-bold"
          style={{ color: member.avatarColor }}
        >
          {member.role}
        </div>

        <p className="text-[14px] leading-[1.6] text-[#334155] dark:text-slate-200">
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
      </article>
    </ScrollReveal>
  );
}

export default function LeadershipMobile({
  onNavigate,
}: LeadershipSectionProps) {
  return (
    <section
      id="leadership"
      className="relative overflow-x-clip border-t border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="relative z-10 mx-auto px-5">
        <ScrollReveal className="mb-8 text-center">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#CBD5E1]/70 bg-white/90 px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#1E3A8A] dark:border-slate-700 dark:bg-slate-800/90 dark:text-sky-300">
            <Icon3D name="users" size={20} rounded="full" />
            <span>{leadershipHeader.badge}</span>
          </div>

          <h2 className="mb-3 flex flex-wrap items-center justify-center gap-2.5 font-display text-[1.95rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-[#111827] dark:text-[var(--text)]">
            <span className="text-[1.2rem]">✨</span>
            <span>
              {leadershipHeader.titlePrefix}{" "}
              <span className="relative inline-block text-[#2563EB] dark:text-blue-400">
                {leadershipHeader.titleHighlight}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[4px] -rotate-2 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #2563eb, #38bdf8, #818cf8, #2563eb)",
                  }}
                />
              </span>
            </span>
            <span className="text-[1.2rem]">✨</span>
          </h2>

          <p className="text-[14px] leading-[1.6] text-[#475569] dark:text-slate-300">
            {leadershipHeader.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5">
          {teamMembers.map((member, idx) => (
            <LeadershipMobileCard
              key={member.id}
              member={member}
              delay={idx * 0.06}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
