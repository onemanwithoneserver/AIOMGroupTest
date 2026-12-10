import { motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { commonQuestionsHeader } from "./data";
import SectionEyebrow from "../components/SectionEyebrow";
import CommonQuestionAccordion from "./CommonQuestionAccordion";

export default function CommonQuestionsTablet() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="common-questions"
      className="hero-surface relative overflow-hidden py-16"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full max-w-[820px] px-7">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.5 }}
          transition={{ duration: 0.42 }}
        >
          <SectionEyebrow>Answers to get started</SectionEyebrow>
          <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {commonQuestionsHeader.title}
          </h2>
          <p className="mt-3 max-w-[560px] text-[14px] leading-[1.65] text-[#334155] dark:text-slate-300">
            A few details on project scope, timelines, getting started, and
            ongoing support.
          </p>
        </motion.div>

        <div className="mt-6">
          <CommonQuestionAccordion />
        </div>
      </div>
    </section>
  );
}
