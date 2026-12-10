import { motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { commonQuestionsHeader } from "./data";
import SectionEyebrow from "../components/SectionEyebrow";
import CommonQuestionAccordion from "./CommonQuestionAccordion";

export default function CommonQuestionsMobile() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="common-questions"
      className="hero-surface relative overflow-hidden py-12"
    >
      <div
        className="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto w-full px-5">
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.5 }}
          transition={{ duration: 0.4 }}
        >
          <SectionEyebrow className="text-[10.5px] tracking-[0.13em]">
            Answers to get started
          </SectionEyebrow>
          <h2 className="mt-2 font-display text-[26px] font-bold leading-[1.18] tracking-[-0.02em] text-[#0F172A] dark:text-white">
            {commonQuestionsHeader.title}
          </h2>
          <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#334155] dark:text-slate-300">
            A few details on project scope, timelines, getting started, and
            ongoing support.
          </p>
        </motion.div>

        <div className="mt-5">
          <CommonQuestionAccordion />
        </div>
      </div>
    </section>
  );
}
