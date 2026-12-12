import { ClinicProIcon } from "../shared";
import { multiBranchData } from "./data";

export default function MultiBranchArchitectureMobile() {
  return (
    <section
      id="clinicpro-multibranch"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-white py-14 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {multiBranchData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[25px] font-extrabold leading-[1.15] text-[#0F172A] dark:text-white">
          {multiBranchData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {multiBranchData.titleAccent}
          </span>
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {multiBranchData.hierarchy.map((tier) => (
            <div
              key={tier.label}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-white"
              style={{ backgroundColor: tier.color }}
            >
              <ClinicProIcon name={tier.icon} size={15} />
              <span className="font-display text-[12px] font-bold">
                {tier.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-3">
          {multiBranchData.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white"
                style={{ backgroundColor: pillar.accent }}
              >
                <ClinicProIcon name={pillar.icon} size={17} />
              </span>
              <div>
                <div className="font-display text-[14px] font-extrabold text-[#0F172A] dark:text-white">
                  {pillar.title}
                </div>
                <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                  {pillar.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
