import { useState } from "react";
import { motion } from "motion/react";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import ScrollReveal from "../../components/animations/ScrollReveal";
import { assetUrl, clientLogos, clientsCopy } from "./data";

export default function ClientsDesktop() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section
      aria-label="Our Clients"
      className="relative overflow-hidden py-8"
    >
      <ScrollReveal className="relative z-10 mx-auto mb-4 w-full max-w-[1360px] px-[clamp(20px,3.5vw,48px)] text-center">
        <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#0F172A] dark:text-slate-100">
          <HandshakeOutlinedIcon
            sx={{ fontSize: 15, color: "#0F766E" }}
            aria-hidden="true"
          />
          <span>{clientsCopy.badge}</span>
        </div>

        <h2 className="mt-2 font-display text-[22px] font-bold tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {clientsCopy.heading}
        </h2>
      </ScrollReveal>

      <div
        className="marquee-container relative z-10 mx-auto w-[calc(100%_-_48px)] max-w-[1360px] overflow-x-hidden rounded-[10px] bg-[#020617]/[0.035] px-2 py-2 shadow-[inset_0_8px_24px_-18px_rgba(15,23,42,0.32)] dark:bg-black/25"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div
          className="marquee-track flex items-center gap-8"
          style={{ animationPlayState: isPlaying ? "running" : "paused" }}
        >
          {[...clientLogos, ...clientLogos].map((client, idx) => (
            <motion.div
              key={`${client.name}-${idx}`}
              whileHover={{ y: -2, scale: 1.06 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="group flex h-[56px] w-[160px] shrink-0 items-center justify-center px-2"
            >
              <img
                src={assetUrl(`/images/clients/${client.file}`)}
                alt={client.name}
                loading="lazy"
                className="max-h-[46px] max-w-[144px] object-contain opacity-80 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0 dark:brightness-110"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-3 flex w-full max-w-[1360px] justify-start px-[clamp(20px,3.5vw,48px)]">
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-pressed={!isPlaying}
          className="inline-flex min-h-[28px] cursor-pointer items-center gap-1.5 rounded-full border border-[#CBD5E1]/70 px-3 text-[11.5px] font-semibold text-[#334155] transition-colors hover:border-[#1D4ED8]/45 hover:text-[#1D4ED8] dark:border-slate-700 dark:text-slate-300 dark:hover:text-sky-300"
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
        </motion.button>
      </div>
    </section>
  );
}
