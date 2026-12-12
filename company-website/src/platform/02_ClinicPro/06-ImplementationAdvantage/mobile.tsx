import { ClinicProIcon } from "../shared";
import { implementationAdvantageData } from "./data";

export default function ImplementationAdvantageMobile() {
  return (
    <section
      id="clinicpro-rollout"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-[#F7FAFE] py-14 dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto w-full px-5">
        <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
          {implementationAdvantageData.eyebrow}
        </div>
        <h2 className="mt-2 font-display text-[25px] font-extrabold leading-[1.15] text-[#0F172A] dark:text-white">
          {implementationAdvantageData.titleLead}{" "}
          <span className="text-[#1D4ED8] dark:text-sky-400">
            {implementationAdvantageData.titleAccent}
          </span>
        </h2>

        <div className="mt-5 space-y-2.5">
          {implementationAdvantageData.phases.map((p) => (
            <div
              key={p.num}
              className="flex items-start gap-3 rounded-xl border border-[#E1E9F5] bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900"
            >
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white"
                style={{ backgroundColor: p.accent }}
              >
                <ClinicProIcon name={p.icon} size={17} />
              </span>
              <div>
                <div className="font-display text-[13.5px] font-extrabold text-[#0F172A] dark:text-white">
                  {p.num} · {p.title}
                </div>
                <p className="mt-0.5 text-[12px] text-[#475569] dark:text-slate-300">
                  {p.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
