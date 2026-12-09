import { useMemo, useState } from "react";
import { motion } from "motion/react";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import ScrollReveal from "../../components/animations/ScrollReveal";
import ConnectPersonDialog from "../components/ConnectPersonDialog";
import {
  TEAM_DEPARTMENTS,
  ourTeamHeader,
  ourTeamMembers,
  type OurTeamSectionProps,
  type TeamDepartment,
  type TeamDirectoryMember,
} from "./data";

function TeamDirectoryCard({
  member,
  onSelect,
}: {
  member: TeamDirectoryMember;
  onSelect: (member: TeamDirectoryMember) => void;
}) {
  return (
    <motion.article
      onClick={() => onSelect(member)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="group relative flex h-full cursor-pointer flex-col rounded-xl border border-[#E1E9F5] bg-white p-5 transition-all hover:border-[#1D4ED8]/45 hover:shadow-[0_16px_34px_-14px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-sky-400/45"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="grid h-14 w-14 shrink-0 place-items-center rounded-full font-display text-[17px] font-extrabold text-white shadow-sm ring-4 ring-[#F7FAFE] dark:ring-slate-900"
          style={{
            background:
              member.accent === "#1D4ED8"
                ? "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)"
                : "linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)",
          }}
        >
          {member.initials}
        </div>

        <span className="inline-flex items-center gap-1 rounded-full border border-[#E1E9F5] bg-[#F7FAFE] px-2.5 py-1 text-[11px] font-semibold text-[#475569] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <LocationOnOutlinedIcon
            sx={{ fontSize: 13, color: member.accent }}
            aria-hidden="true"
          />
          <span>{member.hub}</span>
        </span>
      </div>

      <div className="mt-4">
        <h3 className="font-display text-[17px] font-bold leading-snug tracking-[-0.01em] text-[#0F172A] transition-colors group-hover:text-[#1D4ED8] dark:text-white dark:group-hover:text-sky-300">
          {member.name}
        </h3>
        <div
          className="mt-0.5 text-[13px] font-semibold"
          style={{ color: member.accent }}
        >
          {member.role}
        </div>
        <div className="mt-0.5 font-mono text-[11.5px] text-[#64748B] dark:text-slate-400">
          {member.handle} · {member.department}
        </div>
      </div>

      <p className="mt-3 text-[13px] leading-[1.6] text-[#475569] dark:text-slate-300">
        {member.specialty}
      </p>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#E1E9F5]/80 pt-3.5 dark:border-slate-800">
        <div className="flex flex-wrap gap-1.5">
          {member.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#EEF3FD] px-2 py-0.5 text-[11px] font-semibold text-[#1E3A8A] dark:bg-slate-800 dark:text-sky-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(member);
          }}
          aria-label={`Connect with ${member.name}`}
          className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full border border-[#E1E9F5] text-[#475569] transition-colors hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white dark:border-slate-700 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:bg-sky-500"
        >
          <ArrowOutwardIcon sx={{ fontSize: 14 }} aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}

export default function OurTeamDesktop({ onNavigate }: OurTeamSectionProps) {
  const [selectedDept, setSelectedDept] = useState<TeamDepartment>("All");
  const [query, setQuery] = useState("");
  const [selectedMember, setSelectedMember] =
    useState<TeamDirectoryMember | null>(null);

  const filteredMembers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ourTeamMembers.filter((m) => {
      const deptMatch =
        selectedDept === "All" || m.department === selectedDept;
      if (!deptMatch) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.handle.toLowerCase().includes(q) ||
        m.hub.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedDept, query]);

  return (
    <section
      id="our-team"
      className="relative border-t border-[#E1E9F5] bg-white py-20 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="relative z-10 mx-auto max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[640px]">
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
              {ourTeamHeader.badge}
            </div>
            <h2 className="mt-2 font-display text-[clamp(32px,3.4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#0F172A] dark:text-white">
              {ourTeamHeader.titlePrefix}{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                {ourTeamHeader.titleHighlight}
              </span>
            </h2>
          </div>

          <div className="relative w-full max-w-[300px]">
            <SearchOutlinedIcon
              sx={{ fontSize: 18 }}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search people, role, or hub..."
              aria-label="Search team directory"
              className="h-10 w-full rounded-full border border-[#CBD5E1] bg-[#F7FAFE] pr-4 pl-10 text-[13.5px] font-medium text-[#0F172A] outline-none transition-colors placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-sky-400"
            />
          </div>
        </ScrollReveal>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#E1E9F5] pb-5 dark:border-slate-800">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter team by group"
          >
            {TEAM_DEPARTMENTS.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDept(dept)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                    active
                      ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                      : "border-[#E1E9F5] bg-[#F7FAFE] text-[#475569] hover:border-[#1D4ED8]/45 hover:text-[#0F172A] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>

        </div>

        <div className="mt-7 grid grid-cols-4 gap-5">
          {filteredMembers.map((member) => (
            <TeamDirectoryCard
              key={member.id}
              member={member}
              onSelect={setSelectedMember}
            />
          ))}
        </div>

        <ConnectPersonDialog
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          onNavigate={onNavigate}
        />

        {filteredMembers.length === 0 && (
          <div className="mt-8 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-8 text-center text-[14px] text-[#475569] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            No team members match &ldquo;{query}&rdquo;.{" "}
            <button
              type="button"
              onClick={() => {
                setSelectedDept("All");
                setQuery("");
              }}
              className="cursor-pointer font-bold text-[#1D4ED8] underline underline-offset-4 dark:text-sky-400"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
