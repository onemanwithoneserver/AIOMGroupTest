import { deliveryProcessHeader, deliverySteps } from "./data";

export default function DeliveryProcessMobile() {
  return (
    <section
      id="delivery-process"
      className="bg-[linear-gradient(155deg,#050D1E_0%,#0B2545_65%,#081C38_100%)] py-14 text-white"
    >
      <div className="mx-auto w-full px-5">
        <h2 className="font-display text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-white">
          {deliveryProcessHeader.title}
        </h2>

        <div className="mt-7 space-y-6">
          {deliverySteps.map((step) => (
            <article key={step.number}>
              <div
                aria-hidden="true"
                style={{ backgroundColor: step.accent }}
                className="mb-3 h-[2px] w-full"
              />
              <h3 className="font-display text-[16px] font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slate-300">
                {step.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
