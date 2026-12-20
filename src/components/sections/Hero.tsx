import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import rifatHero from "@/assets/rifat-hero.webp";
import logoMark from "@/assets/rifat360-logo.webp";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: "easeOut" as const },
});

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white text-slate-950"
    >
      {/* faint diagonal guides, like the reference */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 1440 760"
      >
        <line x1="90" y1="760" x2="430" y2="90" stroke="#E0F2FE" strokeWidth="1.5" />
        <line x1="1330" y1="760" x2="1010" y2="120" stroke="#E0F2FE" strokeWidth="1.5" />
        <line x1="0" y1="700" x2="1440" y2="700" stroke="#E7F3FB" strokeWidth="1.5" />
      </svg>

      {/* left vertical line with dot */}
      <div className="pointer-events-none absolute left-8 top-[300px] hidden xl:block" aria-hidden="true">
        <span className="block h-2 w-2 -translate-x-[3px] rounded-full bg-[#00A3FF]" />
        <span className="block h-44 w-px bg-gradient-to-b from-[#00A3FF]/70 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-6 pb-12 pt-[112px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-4 lg:px-10 lg:pb-4 lg:pt-[104px]">
        {/* Left copy */}
        <div className="relative z-10 max-w-[620px]">
          <motion.span
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50/70 px-4 py-1.5 text-[13px] font-medium text-slate-700"
          >
            <span className="h-2 w-2 rounded-full bg-[#00A3FF]" />
            AI Consultant
          </motion.span>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 font-['Playfair_Display',Georgia,serif] text-[52px] font-semibold leading-[1.06] tracking-[-0.01em] sm:text-[68px] lg:text-[72px]"
          >
            I Turn Ideas
            <br />
            into{" "}
            <em className="bg-gradient-to-r from-[#00A3FF] to-[#38BDF8] bg-clip-text font-medium italic text-transparent">
              Intelligent
            </em>
            <br />
            Solutions.
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-7 text-[17px] leading-relaxed text-slate-700"
          >
            AI Automation, Voice Agents &amp; Creative Technology.
            <br />
            Let&apos;s build what&apos;s next, together.
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#00A3FF] to-[#38BDF8] px-7 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_rgba(0,163,255,0.35)] transition-transform hover:-translate-y-0.5"
            >
              Explore My Work
              <ArrowRight size={18} />
            </a>
            <a href="#work" className="group inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#00A3FF]/60 text-[#00A3FF] transition-colors group-hover:bg-sky-50">
                <Play size={17} className="ml-0.5 fill-current" />
              </span>
              <span className="text-[15px] font-semibold text-slate-900">
                Watch Intro
              </span>
            </a>
          </motion.div>
        </div>

        {/* Right photo over giant R */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto mt-14 w-full max-w-[600px] lg:mx-0 lg:mt-0 lg:justify-self-end"
        >
          <img
            src={logoMark}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 top-1/2 z-0 w-[440px] max-w-none -translate-y-[54%] select-none mix-blend-multiply [mask-image:radial-gradient(ellipse_at_center,black_52%,transparent_76%)] sm:w-[620px] lg:-right-12"
          />
          <img
            src={rifatHero}
            alt="Rifat — AI Consultant and Creative Technologist"
            className="relative z-10 mx-auto w-full max-w-[440px] drop-shadow-[0_24px_40px_rgba(2,32,71,0.18)]"
          />
          <span
            aria-hidden="true"
            className="absolute right-1 top-[40%] z-20 -rotate-6 font-['Great_Vibes',cursive] text-5xl text-white drop-shadow-[0_2px_10px_rgba(2,32,71,0.45)] sm:text-6xl"
          >
            Rifat
          </span>
        </motion.div>
      </div>
    </section>
  );
}
