import { useState } from "react";
import { OrganNestIcon } from "../shared";
import { ecosystemData } from "./data";

export default function EcosystemMobile() {
  const [role, setRole] = useState<"farmers" | "consumers">("farmers");
  const list =
    role === "farmers"
      ? ecosystemData.farmerCapabilities
      : ecosystemData.consumerCapabilities;
  const accent = role === "farmers" ? "#0F766E" : "#1D4ED8";

  return (
    <section
      id="organnest-ecosystem"
      className="scroll-mt-20 border-b border-[#E1E9F5] bg-[#F7FAFE] py-12 dark:border-[var(--border)] dark:bg-[var(--bg-soft)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11px] font-bold tracking-[0.12em] text-[#0F766E] uppercase">
          {ecosystemData.eyebrow}
        </div>
        <h2 className="mt-1.5 font-display text-[26px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0F172A] dark:text-[var(--text)]">
          {ecosystemData.titleStart}
          <span className="text-[#1D4ED8]">{ecosystemData.titleAccent}</span>
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-1 rounded-full border border-[#E1E9F5] bg-white p-1 dark:border-[var(--border)] dark:bg-[var(--bg)]">
          <button
            type="button"
            onClick={() => setRole("farmers")}
            className={`rounded-full py-2 text-[12px] font-semibold ${
              role === "farmers"
                ? "bg-[#0F766E] text-white"
                : "text-[#475569] dark:text-[var(--text-muted)]"
            }`}
          >
            For Farmers
          </button>
          <button
            type="button"
            onClick={() => setRole("consumers")}
            className={`rounded-full py-2 text-[12px] font-semibold ${
              role === "consumers"
                ? "bg-[#1D4ED8] text-white"
                : "text-[#475569] dark:text-[var(--text-muted)]"
            }`}
          >
            For Consumers
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {list.map((cap) => (
            <div
              key={cap.title}
              className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-[var(--border)] dark:bg-[var(--bg)]"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: accent }}
              >
                <OrganNestIcon name={cap.icon} size={16} />
              </span>
              <div>
                <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-[var(--text)]">
                  {cap.title}
                </div>
                <p className="mt-0.5 text-[12px] text-[#475569] dark:text-[var(--text-muted)]">
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
