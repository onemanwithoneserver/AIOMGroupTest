import { assetUrl } from "../../../components/data/siteData";
import { MedisysIcon } from "../shared";
import { easyDocData, lataData } from "./data";

export default function ConnectedExtensionsMobile() {
  return (
    <section
      id="medisys-extensions"
      className="relative scroll-mt-[72px] border-b border-[#E1E9F5] bg-white py-14 dark:border-slate-800 dark:bg-[var(--bg)]"
    >
      <div className="mx-auto w-full space-y-12 px-5">
        <div>
          <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
            {lataData.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-[25px] font-bold leading-[1.15] text-[#0F172A] dark:text-white">
            LATA Insurance Integration,{" "}
            <span className="text-[#1D4ED8] dark:text-sky-400">
              Built into MEDISYS
            </span>
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#475569] dark:text-slate-300">
            {lataData.subtitle}
          </p>

          <div className="mt-6 grid gap-2.5">
            {lataData.benefits.map((b) => (
              <div
                key={b.num}
                className="flex gap-3 rounded-2xl border border-[#E1E9F5] bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e6f4f3] text-[#0F766E] dark:bg-teal-950 dark:text-teal-300">
                  <MedisysIcon name={b.icon} size={20} />
                </span>
                <div>
                  <div className="font-display text-[14px] font-bold text-[#0F172A] dark:text-white">
                    {b.title}
                  </div>
                  <p className="mt-1 text-[12px] leading-relaxed text-[#475569] dark:text-slate-300">
                    {b.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#E1E9F5] pt-10 dark:border-slate-800">
          <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E] dark:text-teal-300">
            {easyDocData.eyebrow}
          </div>
          <h2 className="mt-2 font-display text-[25px] font-bold leading-[1.15] text-[#0F172A] dark:text-white">
            EasyDoc Patient App,{" "}
            <span className="text-[#0F766E] dark:text-teal-300">
              Care Beyond the Hospital
            </span>
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-3">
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
                <div className="p-2.5">
                  <div className="font-display text-[12.5px] font-bold text-[#0F172A] dark:text-white">
                    {item.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
