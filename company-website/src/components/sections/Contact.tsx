import { motion } from "motion/react";
import EmailIcon from "@mui/icons-material/Email";
import LanguageIcon from "@mui/icons-material/Language";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ScrollReveal from "../animations/ScrollReveal";
import ContactForm from "../forms/ContactForm";
import { contactChannels, officeLocations } from "../../data/siteData";
import { useAppStore } from "../../store/useAppStore";
import { playClickSound } from "../../lib/sound";

export default function Contact() {
  const selectedOfficeId = useAppStore((s) => s.selectedOfficeId);
  const setSelectedOfficeId = useAppStore((s) => s.setSelectedOfficeId);
  const soundEnabled = useAppStore((s) => s.soundEnabled);

  const activeOffice =
    officeLocations.find((o) => o.id === selectedOfficeId) ??
    officeLocations[1];
  const mapUrl =
    activeOffice.mapEmbedUrl ?? officeLocations[1].mapEmbedUrl ?? "";

  return (
    <section
      id="contact"
      className="border-t border-[var(--border)] bg-[var(--bg-subtle)] py-16 lg:py-22"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6">
        <ScrollReveal className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-600/20 bg-[var(--primary-soft)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563eb] dark:text-blue-300">
            <EmailIcon sx={{ fontSize: 15 }} aria-hidden="true" />
            <span>Contact Us</span>
          </div>
          <h2 className="text-3xl font-extrabold text-[var(--text)] sm:text-4xl lg:text-[2.65rem]">
            Let&rsquo;s Build{" "}
            <span className="gradient-text">Something Great</span>
          </h2>
          <p className="mt-3 text-base text-[var(--text-muted)]">
            Ready to transform your enterprise or healthcare operations? Reach
            our regional teams directly or send us your project inquiry.
          </p>
        </ScrollReveal>

        <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <ScrollReveal className="luxury-glass rounded-[30px] p-6 sm:p-8">
            <ContactForm />
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="space-y-4">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <motion.a
                whileHover={{ y: -3 }}
                href={`mailto:${contactChannels.email}`}
                className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] border-l-4 border-l-[#2563eb] bg-[var(--surface)] p-4 shadow-xs transition-shadow hover:shadow-[var(--shadow-md)]"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--primary-soft)] text-[#2563eb]">
                  <EmailIcon sx={{ fontSize: 21 }} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Email Support
                  </div>
                  <div className="truncate text-sm font-bold text-[var(--text)]">
                    {contactChannels.email}
                  </div>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ y: -3 }}
                href={`https://${contactChannels.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] border-l-4 border-l-[#06b6d4] bg-[var(--surface)] p-4 shadow-xs transition-shadow hover:shadow-[var(--shadow-md)]"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[#06b6d4]">
                  <LanguageIcon sx={{ fontSize: 21 }} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Website
                  </div>
                  <div className="truncate text-sm font-bold text-[var(--text)]">
                    {contactChannels.website}
                  </div>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ y: -3 }}
                href="tel:+601126625411"
                className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] border-l-4 border-l-[#8b5cf6] bg-[var(--surface)] p-4 shadow-xs transition-shadow hover:shadow-[var(--shadow-md)]"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--purple-soft)] text-[#8b5cf6]">
                  <PhoneIcon sx={{ fontSize: 21 }} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Malaysia Phone
                  </div>
                  <div className="text-sm font-bold text-[var(--text)]">
                    {contactChannels.malaysiaPhone}
                  </div>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ y: -3 }}
                href="tel:+919494797477"
                className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] border-l-4 border-l-[#f59e0b] bg-[var(--surface)] p-4 shadow-xs transition-shadow hover:shadow-[var(--shadow-md)]"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--orange-soft)] text-[#f59e0b]">
                  <PhoneIcon sx={{ fontSize: 21 }} aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    India Phone
                  </div>
                  <div className="text-sm font-bold text-[var(--text)]">
                    {contactChannels.indiaPhone}
                  </div>
                </div>
              </motion.a>
            </div>

            <div className="luxury-glass overflow-hidden rounded-[30px] p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Global Offices
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {officeLocations.map((office) => {
                    const active = office.id === selectedOfficeId;
                    return (
                      <button
                        key={office.id}
                        type="button"
                        onClick={() => {
                          setSelectedOfficeId(office.id);
                          playClickSound(soundEnabled);
                        }}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                          active
                            ? "bg-[#2563eb] text-white shadow-xs"
                            : "bg-[var(--bg-muted)] text-[var(--text-secondary)] hover:text-[#2563eb]"
                        }`}
                      >
                        {office.country}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-display text-base font-bold text-[var(--text)]">
                    <LocationOnIcon
                      sx={{ fontSize: 19, color: activeOffice.color }}
                      aria-hidden="true"
                    />
                    <span>AIOM {activeOffice.country}</span>
                  </div>
                  {activeOffice.badge && (
                    <span className="rounded-full bg-[var(--emerald-soft)] px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      {activeOffice.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                  {activeOffice.address}
                </p>
                {activeOffice.missingNote && (
                  <span className="mt-2 inline-block rounded-full border border-dashed border-amber-500/60 bg-[var(--orange-soft)] px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    {activeOffice.missingNote}
                  </span>
                )}
              </div>

              {mapUrl && (
                <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
                  <iframe
                    title={`AIOM Group ${activeOffice.country} Office Map`}
                    src={mapUrl}
                    className="h-56 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
