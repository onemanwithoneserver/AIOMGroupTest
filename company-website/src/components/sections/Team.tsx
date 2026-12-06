import GroupsIcon from "@mui/icons-material/Groups";
import StarIcon from "@mui/icons-material/Star";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CodeIcon from "@mui/icons-material/Code";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ScrollReveal from "../animations/ScrollReveal";
import TiltCard from "../animations/TiltCard";
import { leadershipTeam, type LeaderProfile } from "../../data/siteData";

const accentHex: Record<LeaderProfile["accent"], string> = {
  blue: "#2563eb",
  emerald: "#10b981",
  purple: "#7c3aed",
};

const accentStyles: Record<
  LeaderProfile["accent"],
  {
    avatar: string;
    badge: string;
    role: string;
    Icon: typeof StarIcon;
  }
> = {
  blue: {
    avatar: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25",
    badge: "bg-blue-600 text-white",
    role: "text-blue-600 dark:text-blue-400",
    Icon: StarIcon,
  },
  emerald: {
    avatar:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
    badge: "bg-emerald-600 text-white",
    role: "text-emerald-600 dark:text-emerald-400",
    Icon: RocketLaunchIcon,
  },
  purple: {
    avatar:
      "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25",
    badge: "bg-violet-600 text-white",
    role: "text-violet-600 dark:text-violet-400",
    Icon: CodeIcon,
  },
};

export default function Team() {
  return (
    <section id="team" className="py-16 lg:py-22">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6">
        <ScrollReveal className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-[var(--primary-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563eb] dark:text-blue-300">
            <GroupsIcon sx={{ fontSize: 16 }} aria-hidden="true" />
            <span>Executive Leadership</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--text)] sm:text-4xl lg:text-[2.65rem]">
            The Minds Behind <span className="gradient-text">AIOM</span>
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            Led by experienced enterprise technology founders alongside
            certified IT professionals, dedicated resource pools, and industry
            domain experts.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {leadershipTeam.map((leader, idx) => {
            const style = accentStyles[leader.accent];
            const BadgeIcon = style.Icon;
            return (
              <ScrollReveal key={leader.name} delay={idx * 0.08}>
                <TiltCard
                  accent={accentHex[leader.accent]}
                  className="luxury-glass flex h-full flex-col items-center rounded-[26px] p-7 text-center transition-all hover:border-blue-600/35 hover:shadow-[var(--shadow-lg)]"
                >
                  <div className="relative mb-5">
                    <div
                      className={`grid h-20 w-20 place-items-center rounded-full border-2 font-display text-2xl font-extrabold ${style.avatar}`}
                    >
                      {leader.initials}
                    </div>
                    <span
                      className={`absolute -right-1 -bottom-1 grid h-7 w-7 place-items-center rounded-full shadow-md ${style.badge}`}
                      aria-hidden="true"
                    >
                      <BadgeIcon sx={{ fontSize: 15 }} />
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[var(--text)]">
                    {leader.name}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-bold uppercase tracking-wider ${style.role}`}
                  >
                    {leader.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {leader.bio}
                  </p>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="mx-auto mt-8 flex max-w-4xl items-start gap-3 rounded-2xl border border-dashed border-amber-500/55 bg-[var(--orange-soft)] p-4 text-xs text-[var(--text-secondary)] sm:text-sm">
          <InfoOutlinedIcon
            sx={{ fontSize: 18, color: "#d97706", mt: "1px" }}
            aria-hidden="true"
          />
          <p>
            <strong>Team Directory Note:</strong> Leadership profiles above are
            referenced from <code>index.html</code>; individual staff photos and
            extended staff directory rosters are not included in the source PDFs
            and can be added once provided.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
