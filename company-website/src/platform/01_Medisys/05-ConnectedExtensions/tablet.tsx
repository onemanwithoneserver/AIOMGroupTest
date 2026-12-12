import { assetUrl } from "../../../components/data/siteData";
import { easyDocData, lataData } from "./data";

export default function ConnectedExtensionsTablet() {
  return (
    <section
      id="medisys-extensions"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-white py-16 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[960px] space-y-14 px-7">
        {/* LATA */}
        <div>
          <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
            {lataData.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
            LATA Insurance Integration,{" "}
            <span className="text-[#1D4ED8] dark:text-sky-400">
              Built into MEDISYS
            </span>
          </h2>
          <p className="mt-2 text-[14.5px] text-[#475569] dark:text-slate-300">
            {lataData.subtitle}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-5">
            {lataData.benefits.map((b) => (
              <div
                key={b.num}
                className="border-t border-[#E1E9F5] pt-3.5 dark:border-slate-800"
              >
                <span className="mb-1.5 block h-[2px] w-5 rounded-full bg-[#1D4ED8]" />
                <div className="font-display text-[14.5px] font-bold text-[#0F172A] dark:text-white">
                  {b.title}
                </div>
                <p className="mt-1 text-[12.5px] text-[#475569] dark:text-slate-300">
                  {b.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {lataData.journeySteps.map((st) => (
              <div
                key={st.num}
                className="rounded-xl border border-[#E1E9F5] bg-[#F7FAFE] p-3.5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="font-display text-[11px] font-extrabold text-[#1D4ED8]">
                  {st.num}
                </div>
                <div className="mt-0.5 font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                  {st.title}
                </div>
                <div className="mt-0.5 text-[11.5px] text-[#64748B] dark:text-slate-400">
                  {st.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* EasyDoc */}
        <div className="border-t border-[#E1E9F5] pt-12 dark:border-slate-800">
          <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
            {easyDocData.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-[32px] font-extrabold leading-[1.12] text-[#0F172A] dark:text-white">
            EasyDoc Patient App,{" "}
            <span className="text-[#0F766E] dark:text-teal-300">
              Care Beyond the Hospital
            </span>
          </h2>

          <div className="mt-6 grid grid-cols-3 gap-4">
            {easyDocData.pathways.map((item) => (
              <div
                key={item.title}
                className="overflow-hidden rounded-xl border border-[#E1E9F5] bg-white dark:border-slate-800 dark:bg-slate-900"
              >
                <img
                  src={assetUrl(item.image)}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-3">
                  <div className="font-display text-[13px] font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </div>
                  <p className="mt-0.5 text-[11.5px] text-[#64748B] dark:text-slate-400">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
