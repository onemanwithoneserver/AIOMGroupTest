import { motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { commonQuestionsHeader } from "./data";
import SectionEyebrow from "../components/SectionEyebrow";
import CommonQuestionAccordion from "./CommonQuestionAccordion";

export default function CommonQuestionsDesktop() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="common-questions"
      className="hero-surface relative overflow-hidden py-20"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-10 h-80 w-80 rounded-full bg-[#38BDF8]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1180px] grid-cols-12 items-start gap-10 px-[clamp(20px,3.5vw,48px)]">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.5 }}
          transition={{ duration: 0.45 }}
          className="col-span-4 pt-3"
        >
          <SectionEyebrow className="text-[11.5px] tracking-[0.14em]">
            Answers to get started
          </SectionEyebrow>
          <h2 className="mt-3 font-display text-[clamp(30px,3vw,38px)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {commonQuestionsHeader.title}
          </h2>
          <motion.span
            aria-hidden="true"
            initial={reducedMotion ? undefined : { scaleX: 0 }}
            animate={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 block h-[3px] w-14 origin-left rounded-full bg-[linear-gradient(90deg,#3B82F6,#14B8A6)]"
          />
          <p className="mt-4 max-w-[320px] text-[14.5px] leading-[1.7] text-[#334155] dark:text-slate-300">
            A few details on project scope, timelines, getting started, and
            ongoing support.
          </p>
        </motion.div>

        <div className="col-span-8">
          <CommonQuestionAccordion />
        </div>
      </div>
    </section>
  );
}
