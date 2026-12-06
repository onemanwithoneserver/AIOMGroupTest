import { assetUrl, contactChannels, navItems } from "../../data/siteData";

interface FooterProps {
  onOpenContactPage: () => void;
}

export default function Footer({ onOpenContactPage }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-subtle)] py-14">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6">
        <div className="grid gap-10 border-b border-[var(--border)] pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5"
              aria-label="AIOM Group Home"
            >
              <span className="grid h-9 w-9 place-items-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)]">
                <img
                  src={assetUrl("/Logo.png")}
                  alt="AIOM Logo"
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain"
                />
              </span>
              <span
                className="font-display text-2xl font-black tracking-wider"
                aria-hidden="true"
              >
                <span className="logo-a">A</span>
                <span className="logo-i">I</span>
                <span className="logo-o">O</span>
                <span className="logo-m">M</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-[var(--text-muted)]">
              AIOM Group &mdash; Innovative IT &amp; Health Eco System solutions
              driving efficiency, digital transformation, and growth.
            </p>
            <span className="mt-3 inline-flex items-center rounded-full border border-dashed border-amber-500/60 bg-[var(--orange-soft)] px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
              Social media links not in PDFs
            </span>
          </div>

          <div>
            <h3 className="mb-3.5 text-sm font-bold uppercase tracking-wider text-[var(--text)]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-block transition-all hover:translate-x-1 hover:text-[#2563eb]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenContactPage}
                  className="cursor-pointer text-left transition-all hover:translate-x-1 hover:text-[#2563eb]"
                >
                  Contact Portal
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3.5 text-sm font-bold uppercase tracking-wider text-[var(--text)]">
              Products
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li>
                <a
                  href="#products"
                  className="inline-block transition-all hover:translate-x-1 hover:text-[#2563eb]"
                >
                  PulseNeX Ecosystem
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="inline-block transition-all hover:translate-x-1 hover:text-[#2563eb]"
                >
                  MEDISYS&trade; HMS
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="inline-block transition-all hover:translate-x-1 hover:text-[#2563eb]"
                >
                  LATA, EasyDoc &amp; ClinicPro
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="inline-block transition-all hover:translate-x-1 hover:text-[#2563eb]"
                >
                  Campus-X
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="inline-block transition-all hover:translate-x-1 hover:text-[#2563eb]"
                >
                  BIOGATE &amp; NexDrift
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3.5 text-sm font-bold uppercase tracking-wider text-[var(--text)]">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li>
                <a
                  href={`mailto:${contactChannels.email}`}
                  className="hover:text-[#2563eb]"
                >
                  {contactChannels.email}
                </a>
              </li>
              <li>
                <a href="tel:+601126625411" className="hover:text-[#2563eb]">
                  MY: {contactChannels.malaysiaPhone}
                </a>
              </li>
              <li>
                <a href="tel:+919494797477" className="hover:text-[#2563eb]">
                  IN: {contactChannels.indiaPhone}
                </a>
              </li>
              <li>
                <a
                  href={`https://${contactChannels.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#2563eb]"
                >
                  {contactChannels.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 text-xs text-[var(--text-muted)]">
          <p>&copy; 2026 AIOM. Copyright Reserved by AIOM.</p>
          <p>
            Built with React 19 + Vite + React Three Fiber + Zustand + Howler.js
            + Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
