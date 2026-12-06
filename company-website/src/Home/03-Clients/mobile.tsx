import { useState } from "react";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { assetUrl, clientLogos, clientsCopy } from "./data";

export default function ClientsMobile() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section
      aria-label="Our Clients"
      className="relative overflow-hidden border-y border-[#E1E9F5] bg-white/70 py-11 backdrop-blur-md dark:border-slate-800 dark:bg-[var(--bg-subtle)]"
    >
      <div className="mx-auto mb-6 w-full px-5 text-center">
        <div className="liquid-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0F172A] dark:text-slate-100">
          <HandshakeOutlinedIcon
            sx={{ fontSize: 15, color: "#0F766E" }}
            aria-hidden="true"
          />
          <span>{clientsCopy.badge}</span>
        </div>

        <h2 className="mt-2.5 font-display text-[21px] font-bold leading-snug tracking-[-0.02em] text-[#0F172A] dark:text-white">
          {clientsCopy.heading}
        </h2>
      </div>

      <div className="marquee-container relative overflow-x-hidden py-3">
        <div
          className="marquee-track items-center gap-3 px-3"
          style={!isPlaying ? { animationPlayState: "paused" } : undefined}
        >
          {clientLogos.map((client) => (
            <div
              key={client.file}
              title={client.name}
              className="flex h-[64px] w-[164px] shrink-0 items-center justify-center px-3.5"
            >
              <span className="inline-flex items-center justify-center transition-all duration-300 ease-out active:-translate-y-1 active:scale-105 hover:-translate-y-1.5 hover:scale-110 hover:drop-shadow-[0_12px_16px_rgba(29,78,216,0.28)]">
                <img
                  src={assetUrl(`/images/clients/${client.file}`)}
                  alt={client.name}
                  width={136}
                  height={46}
                  loading="lazy"
                  decoding="async"
                  className={`max-h-[44px] w-auto max-w-[130px] object-contain ${
                    client.darkBg ? "invert dark:invert-0" : ""
                  }`}
                />
              </span>
            </div>
          ))}
          {clientLogos.map((client) => (
            <div
              key={`${client.file}-dup`}
              aria-hidden="true"
              className="flex h-[64px] w-[164px] shrink-0 items-center justify-center px-3.5"
            >
              <span className="inline-flex items-center justify-center transition-all duration-300 ease-out active:-translate-y-1 active:scale-105 hover:-translate-y-1.5 hover:scale-110 hover:drop-shadow-[0_12px_16px_rgba(29,78,216,0.28)]">
                <img
                  src={assetUrl(`/images/clients/${client.file}`)}
                  alt=""
                  width={136}
                  height={46}
                  loading="lazy"
                  decoding="async"
                  className={`max-h-[44px] w-auto max-w-[130px] object-contain ${
                    client.darkBg ? "invert dark:invert-0" : ""
                  }`}
                />
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-1 flex w-full justify-end px-5">
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={
            isPlaying
              ? "Pause client logos auto-scrolling"
              : "Play client logos auto-scrolling"
          }
          aria-pressed={!isPlaying}
          title={isPlaying ? "Pause auto-scroll" : "Play auto-scroll"}
          className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#CBD5E1] bg-white/90 text-[#0F172A] shadow-xs transition-all duration-200 hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-400"
        >
          {isPlaying ? (
            <PauseIcon sx={{ fontSize: 12 }} aria-hidden="true" />
          ) : (
            <PlayArrowIcon sx={{ fontSize: 13 }} aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
