import { motion } from "motion/react";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { deliveryProcessHeader, deliverySteps } from "./data";

export default function DeliveryProcessDesktop() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="delivery-process"
      className="bg-[linear-gradient(155deg,#050D1E_0%,#0B2545_65%,#081C38_100%)] py-20 text-white"
    >
      <div className="mx-auto w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)]">
        <ScrollReveal>
          <h2 className="font-display text-[clamp(30px,3vw,40px)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
            {deliveryProcessHeader.title}
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-4 gap-8">
          {deliverySteps.map((step, idx) => (
            <ScrollReveal key={step.number} delay={idx * 0.06}>
              <article>
                <motion.div
                  aria-hidden="true"
                  initial={reducedMotion ? undefined : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    backgroundColor: step.accent,
                    transformOrigin: "left",
                  }}
                  className="mb-4 h-[2px] w-full"
                />
                <h3 className="font-display text-[17.5px] font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-slate-300">
                  {step.desc}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
