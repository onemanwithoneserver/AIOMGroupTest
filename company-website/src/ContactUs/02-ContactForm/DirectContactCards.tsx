import { useRef, type MouseEvent } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "../../components/hooks/useReducedMotion";
import { HoverArrow } from "../../components/ui/HoverArrow";
import { Icon3D } from "../../components/ui/Icon3D";
import type { DirectContactCard } from "./data";

interface DirectContactCardsProps {
  cards: DirectContactCard[];
  layout?: "stack" | "grid";
  iconSize?: number;
}

function InteractiveContactCard({
  card,
  index,
  iconSize,
}: {
  card: DirectContactCard;
  index: number;
  iconSize: number;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const reducedMotion = useReducedMotion();

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <motion.a
      ref={cardRef}
      href={card.href ?? "#contact-form"}
      target={card.href?.startsWith("http") ? "_blank" : undefined}
      rel={card.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      onMouseMove={handleMouseMove}
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.38,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={reducedMotion ? undefined : { y: -3, x: 4 }}
      whileTap={reducedMotion ? undefined : { scale: 0.99 }}
      className="group relative flex w-full items-center gap-3.5 overflow-hidden rounded-xl border border-[#E1E9F5] bg-white px-4 py-4 shadow-[0_6px_20px_-10px_rgba(15,23,42,0.1)] transition-all duration-300 hover:border-[#CBD5E1] hover:shadow-[0_18px_36px_-14px_rgba(15,23,42,0.18)] dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700"
      style={{
        ["--mx" as string]: "50%",
        ["--my" as string]: "50%",
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-2 left-0 w-[3px] rounded-r-full transition-all duration-300 group-hover:inset-y-0 group-hover:w-[4px]"
        style={{ backgroundColor: card.accentBar }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(240px circle at var(--mx) var(--my), ${card.accentBar}14, transparent 70%)`,
        }}
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-35"
        style={{ backgroundColor: card.accentBar }}
      />

      <Icon3D
        name={card.icon}
        size={iconSize}
        bgGradient={card.iconBgGradient}
        glowColor={card.iconGlowColor}
        flat={false}
      />

      <div className="relative z-10 min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span
            className="text-[10.5px] font-extrabold uppercase tracking-[0.09em]"
            style={{ color: card.accentBar }}
          >
            {card.label}
          </span>
        </div>
        <div className="mt-0.5 truncate font-display text-[15.5px] font-bold text-[#0F172A] dark:text-white">
          {card.value}
        </div>
        <div className="mt-0.5 text-[12px] text-[#64748B] dark:text-slate-400">
          {card.helper}
        </div>
      </div>

      <span
        className="relative z-10 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[#E1E9F5] bg-[#F7FAFE] text-[#64748B] transition-all duration-200 group-hover:border-transparent group-hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
        style={{
          ["--hover-bg" as string]: card.accentBar,
        }}
        aria-hidden="true"
      >
        <span
          className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ backgroundColor: card.accentBar }}
        />
        <HoverArrow size={14} className="relative z-10" />
      </span>
    </motion.a>
  );
}

export function DirectContactCards({
  cards,
  layout = "stack",
  iconSize = 40,
}: DirectContactCardsProps) {
  return (
    <div
      className={
        layout === "grid"
          ? "grid grid-cols-1 gap-3 sm:grid-cols-2"
          : "flex w-full flex-col gap-3"
      }
    >
      {cards.map((card, idx) => (
        <InteractiveContactCard
          key={card.id}
          card={card}
          index={idx}
          iconSize={iconSize}
        />
      ))}
    </div>
  );
}
