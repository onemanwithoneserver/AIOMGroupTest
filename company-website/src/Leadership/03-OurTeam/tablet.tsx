import { useMemo, useState } from "react";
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

function TeamDirectoryTabletCard({
  member,
  onSelect,
}: {
  member: TeamDirectoryMember;
  onSelect: (member: TeamDirectoryMember) => void;
}) {
  return (
    <article
      onClick={() => onSelect(member)}
      className="group flex h-full cursor-pointer flex-col rounded-xl border border-[#E1E9F5] bg-white p-5 transition-all hover:border-[#1D4ED8]/45 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/80"
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className="grid h-13 w-13 shrink-0 place-items-center rounded-full font-display text-[16px] font-extrabold text-white"
          style={{
            background:
              member.accent === "#1D4ED8"
                ? "linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)"
                : "linear-gradient(135deg, #0F766E 0%, #14B8A6 100%)",
          }}
        >
          {member.initials}
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#E1E9F5] bg-[#F7FAFE] px-2.5 py-0.5 text-[11px] font-semibold text-[#475569] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
          <LocationOnOutlinedIcon
            sx={{ fontSize: 12, color: member.accent }}
            aria-hidden="true"
          />
          <span>{member.hub}</span>
        </span>
      </div>

      <h3 className="mt-3.5 font-display text-[16.5px] font-bold text-[#0F172A] dark:text-white">
        {member.name}
      </h3>
      <div
        className="mt-0.5 text-[12.5px] font-semibold"
        style={{ color: member.accent }}
      >
        {member.role}
      </div>
      <div className="mt-0.5 font-mono text-[11px] text-[#64748B] dark:text-slate-400">
        {member.handle} · {member.department}
      </div>

      <p className="mt-2.5 text-[13px] leading-[1.58] text-[#475569] dark:text-slate-300">
        {member.specialty}
      </p>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#E1E9F5]/80 pt-3 dark:border-slate-800">
        <div className="flex flex-wrap gap-1">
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
          className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full border border-[#E1E9F5] text-[#475569] hover:border-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white dark:border-slate-700 dark:text-slate-300"
        >
          <ArrowOutwardIcon sx={{ fontSize: 13 }} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default function OurTeamTablet({ onNavigate }: OurTeamSectionProps) {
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
      className="relative border-t border-[#E1E9F5] bg-white py-16 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="relative z-10 mx-auto max-w-[960px] px-7">
        <ScrollReveal>
          <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
            {ourTeamHeader.badge}
          </div>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-[34px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#0F172A] dark:text-white">
              {ourTeamHeader.titlePrefix}{" "}
              <span className="text-[#1D4ED8] dark:text-sky-400">
                {ourTeamHeader.titleHighlight}
              </span>
            </h2>

            <div className="relative w-full max-w-[260px]">
              <SearchOutlinedIcon
                sx={{ fontSize: 17 }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search team..."
                aria-label="Search team directory"
                className="h-9.5 w-full rounded-full border border-[#CBD5E1] bg-[#F7FAFE] pr-3 pl-9 text-[13px] text-[#0F172A] outline-none focus:border-[#1D4ED8] dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-6 flex items-center gap-2 overflow-x-auto border-b border-[#E1E9F5] pb-4 dark:border-slate-800">
          {TEAM_DEPARTMENTS.map((dept) => {
            const active = selectedDept === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`shrink-0 cursor-pointer rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors ${
                  active
                    ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                    : "border-[#E1E9F5] bg-[#F7FAFE] text-[#475569] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          {filteredMembers.map((member) => (
            <TeamDirectoryTabletCard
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
      </div>
    </section>
  );
}
