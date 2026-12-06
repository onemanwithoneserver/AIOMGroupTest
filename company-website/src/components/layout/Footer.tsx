import { footerColumns } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0B2545] pt-16 pb-10 text-white">
      {/* Faint Mint Glow at Top Right */}
      <div
        className="pointer-events-none -top-24 -right-24 absolute h-80 w-80 rounded-full bg-[#5EEAD4]/14 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1312px] px-[clamp(20px,4.5vw,64px)]">
        {/* Top Row: Brand on left, 3 link columns on right */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a
              href="#home"
              className="inline-flex min-h-[44px] items-center gap-3"
              aria-label="AIOM Home"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#1D4ED8_0%,#0D9488_100%)] shadow-md">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 19L12 5L19 19"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7.5 14.5H16.5"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-display text-[22px] font-bold tracking-[0.04em] text-white">
                AIOM
              </span>
            </a>

            <p className="mt-4 max-w-xs text-[14.5px] leading-[1.65] text-white/80">
              {footerColumns.description}
            </p>
          </div>

          {footerColumns.columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-3 font-display text-[15px] font-semibold tracking-wide text-[#5EEAD4]">
                {col.title}
              </h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="flex min-h-[40px] items-center text-[14.5px] text-white/85 transition-colors hover:text-[#5EEAD4]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Row: Copyright left, Legal links right */}
        <div className="flex flex-col items-start justify-between gap-4 pt-7 sm:flex-row sm:items-center">
          <p className="text-[13.5px] text-white/[0.78]">
            {footerColumns.copyright}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {footerColumns.legalLinks.map((legal) => (
              <a
                key={legal.label}
                href={legal.href}
                className="inline-flex min-h-[40px] items-center text-[13.5px] text-white/80 transition-colors hover:text-[#5EEAD4]"
              >
                {legal.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
