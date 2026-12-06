import { useState } from "react";
import { motion } from "motion/react";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { assetUrl, clientLogos, clientsCopy } from "./data";

export default function ClientsTablet() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section
      aria-label="Our Clients"
      className="relative overflow-hidden py-7"
    >
      <ScrollReveal className="mx-auto mb-4 w-full max-w-[960px] px-7 text-center">
        <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0F172A] dark:text-slate-100">
          <HandshakeOutlinedIcon
            sx={{ fontSize: 15, color: "#0F766E" }}
            aria-hidden="true"
          />
          <span>{clientsCopy.badge}</span>
        </div>

        <h2 className="mt-2 font-display text-[20px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {clientsCopy.heading}
        </h2>
      </ScrollReveal>

      <div
        className="marquee-container relative mx-auto w-[calc(100%_-_56px)] max-w-[960px] overflow-x-hidden rounded-[10px] bg-[#020617]/[0.035] px-2 py-1.5 shadow-[inset_0_8px_24px_-18px_rgba(15,23,42,0.32)] dark:bg-black/25"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div
          className="marquee-track flex items-center gap-6"
          style={{ animationPlayState: isPlaying ? "running" : "paused" }}
        >
          {[...clientLogos, ...clientLogos].map((client, idx) => (
            <motion.div
              key={`${client.name}-${idx}`}
              whileHover={{ y: -2, scale: 1.05 }}
              className="group flex h-[52px] w-[148px] shrink-0 items-center justify-center px-2"
            >
              <img
                src={assetUrl(`/images/clients/${client.file}`)}
                alt={client.name}
                loading="lazy"
                className="max-h-[38px] max-w-[132px] object-contain opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 dark:brightness-110"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-2.5 flex w-full max-w-[960px] justify-start px-7">
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-pressed={!isPlaying}
          className="inline-flex min-h-[28px] cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1]/70 px-3 text-[11.5px] font-semibold text-[#334155] dark:border-slate-700 dark:text-slate-300"
        >
          {isPlaying ? (
            <>
              <PauseIcon sx={{ fontSize: 13 }} aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <PlayArrowIcon sx={{ fontSize: 13 }} aria-hidden="true" />
              <span>Play</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
