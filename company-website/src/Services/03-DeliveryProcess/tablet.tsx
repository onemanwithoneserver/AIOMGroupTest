import ScrollReveal from "../../components/animations/ScrollReveal";
import { deliveryProcessHeader, deliverySteps } from "./data";

export default function DeliveryProcessTablet() {
  return (
    <section
      id="delivery-process"
      className="bg-[linear-gradient(155deg,#050D1E_0%,#0B2545_65%,#081C38_100%)] py-16 text-white"
    >
      <div className="mx-auto w-full max-w-[1040px] px-7">
        <ScrollReveal>
          <h2 className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.02em] text-white">
            {deliveryProcessHeader.title}
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-2 gap-7">
          {deliverySteps.map((step) => (
            <article key={step.number}>
              <div
                aria-hidden="true"
                style={{ backgroundColor: step.accent }}
                className="mb-3.5 h-[2px] w-full"
              />
              <h3 className="font-display text-[16.5px] font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-slate-300">
                {step.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
