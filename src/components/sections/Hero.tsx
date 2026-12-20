import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import rifatHero from "@/assets/rifat-hero.webp";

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
        <polygon points="980,0 1180,0 620,760 380,760" fill="#E0F2FE" opacity="0.55" />
        <polygon points="0,560 240,760 0,760" fill="#E0F2FE" opacity="0.6" />
        <line x1="90" y1="760" x2="430" y2="90" stroke="#E0F2FE" strokeWidth="1.5" />
        <line x1="1330" y1="760" x2="1010" y2="120" stroke="#E0F2FE" strokeWidth="1.5" />
        <line x1="0" y1="700" x2="1440" y2="700" stroke="#E7F3FB" strokeWidth="1.5" />
      </svg>

      {/* left vertical line with dot */}
      <div className="pointer-events-none absolute left-8 top-[300px] hidden xl:block" aria-hidden="true">
        <span className="block h-2 w-2 -translate-x-[3px] rounded-full bg-[#00A3FF]" />
        <span className="block h-44 w-px bg-gradient-to-b from-[#00A3FF]/70 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-[1280px] items-stretch gap-10 px-6 pb-0 pt-[100px] lg:min-h-[720px] lg:grid-cols-2 lg:gap-0 lg:px-10 lg:pt-16">
        {/* Left copy */}
        <div className="relative z-10 flex max-w-[600px] flex-col justify-center pb-14 lg:py-16 lg:pb-16">
          <motion.span
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 self-start rounded-full border border-sky-100 bg-sky-50/70 px-4 py-1.5 text-[13px] font-medium text-slate-700"
          >
            <span className="h-2 w-2 rounded-full bg-[#00A3FF]" />
            AI Consultant
          </motion.span>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 font-['Playfair_Display',Georgia,serif] text-[48px] font-medium leading-[1.06] tracking-[-0.01em] sm:text-[60px] lg:text-[76px]"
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
          className="relative mx-auto mt-14 w-full max-w-[560px] lg:mx-0 lg:mt-0 lg:min-h-full lg:max-w-none lg:justify-self-stretch"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 620 540"
            className="pointer-events-none absolute -right-8 top-0 z-0 w-[600px] max-w-none select-none lg:right-0 lg:top-24 lg:w-[590px]"
          >
            <defs>
              <linearGradient id="hero-r" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="45%" stopColor="#00A3FF" />
                <stop offset="100%" stopColor="#BAE6FD" />
              </linearGradient>
            </defs>
            <path
              fill="url(#hero-r)"
              d="M36 96 Q280 18 452 52 Q586 78 578 202 Q570 318 428 342 L584 540 L378 540 L238 356 L96 540 L8 540 L118 308 Q52 224 36 96 Z"
            />
            <path
              fill="#ffffff"
              d="M238 150 Q360 128 438 150 Q492 166 484 222 Q476 276 392 286 L238 286 Z"
            />
          </svg>
          <img
            src={rifatHero}
            alt="Rifat — AI Consultant and Creative Technologist"
            className="relative z-10 mx-auto w-full max-w-[440px] drop-shadow-[0_24px_40px_rgba(2,32,71,0.18)] lg:absolute lg:bottom-0 lg:right-4 lg:w-[540px] lg:max-w-none"
          />
          <span
            aria-hidden="true"
            className="absolute right-0 top-[46%] lg:top-[44%] z-20 -rotate-6 font-['Great_Vibes',cursive] text-5xl text-slate-900 sm:text-6xl"
          >
            Rifat
          </span>
        </motion.div>
      </div>
    </section>
  );
}
