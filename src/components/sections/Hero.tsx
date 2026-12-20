import { useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import rifatHeroPhoto from "@/assets/rifat-hero.png";
import heroRLogo from "@/assets/hero-r-logo.png";

export function Hero() {
  const [introOpen, setIntroOpen] = useState(false);

  const visualContainerStyle = {
    "--r-scale": "1",
    "--r-x": "50%",
    "--r-y": "47%",
    "--photo-x": "38%",
    "--photo-scale": "1",
  } as CSSProperties;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-background pt-6 md:pt-8 lg:pt-8 pb-8 lg:pb-10"
    >
      {/* Left edge decorative line: 2px wide, 120px tall, vertically centered, top 60% #00A3FF, bottom 40% #D5DEE8 */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 w-[2px] h-[120px] z-20 rounded-full"
        style={{
          background:
            "linear-gradient(to bottom, #00A3FF 0%, #00A3FF 60%, #D5DEE8 60%, #D5DEE8 100%)",
        }}
      />

      {/* Layer 2 (z-0): Subtle ambient light-blue glow on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-[55%] z-0"
        style={{
          background:
            "radial-gradient(ellipse at 58% 50%, rgba(0, 163, 255, 0.05) 0%, transparent 70%)",
        }}
      />

      {/* Balanced 45% / 55% Two-Column Composition */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-end gap-8 lg:gap-4">
          {/* Left Column: 48% width for text content */}
          <div className="w-full lg:w-[48%] pb-4 lg:pb-0 lg:self-end">
              <div className="text-left max-w-2xl">
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="mb-6"
                >
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#00A3FF]/25 bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft">
                    <span className="h-2 w-2 rounded-full bg-[#00A3FF]" />
                    AI Consultant
                  </span>
                </motion.div>

                {/* H1 */}
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                  className="font-heading font-semibold text-[3.1rem] sm:text-[3.9rem] md:text-[4.4rem] lg:text-[4.75rem] xl:text-[5.35rem] leading-[1.02] tracking-tight text-[#111827] dark:text-foreground mb-6"
                >
                  I Turn Ideas
                  <br />
                  into{" "}
                  <span className="italic text-[#00A3FF] font-semibold">
                    Intelligent
                  </span>
                  <br />
                  Solutions.
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                  className="text-lg sm:text-xl text-muted-foreground font-body leading-relaxed mb-9 max-w-lg"
                >
                  AI Automation, Voice Agents &amp; Creative Technology.
                  <br className="hidden sm:inline" /> Let&apos;s build what&apos;s
                  next, together.
                </motion.p>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                  className="flex flex-wrap items-center gap-6"
                >
                  <a
                    href="#portfolio"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#00A3FF] hover:bg-[#0090E0] text-white px-8 py-4 text-base font-medium shadow-lg shadow-[#00A3FF]/25 hover:shadow-xl hover:shadow-[#00A3FF]/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Explore My Work
                    <ArrowRight size={18} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIntroOpen(true)}
                    className="group inline-flex items-center gap-3 text-base font-medium text-foreground hover:text-[#00A3FF] transition-colors"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#00A3FF] bg-card text-[#00A3FF] shadow-soft transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#00A3FF] group-hover:text-white">
                      <Play size={16} className="ml-0.5 fill-current" />
                    </span>
                    <span>Watch Intro</span>
                  </button>
                </motion.div>
              </div>
            </div>

            {/* Right Column: 52% width, overflow-visible so sleeve & diagonal ribbon aren't clipped at column boundary */}
            <div
              style={visualContainerStyle}
              className="relative w-full lg:w-[52%] h-[380px] sm:h-[450px] md:h-[490px] lg:h-[515px] xl:h-[550px] flex items-end justify-center overflow-visible"
            >
              {/* Layer 2 (z-[1]): Custom 3D Blue R Asset centered behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-[1] w-[132%] sm:w-[126%] lg:w-[132%] max-w-[860px] aspect-[3/2] dark:opacity-80"
                style={{
                  left: "var(--r-x, 52%)",
                  top: "var(--r-y, 47%)",
                  transform: "translate(-50%, -50%) scale(var(--r-scale, 1))",
                  maskImage:
                    "linear-gradient(to bottom, black 78%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 78%, transparent 100%)",
                }}
              >
                <img
                  src={heroRLogo}
                  alt=""
                  className="w-full h-full object-contain select-none block"
                />
              </div>

            {/* Layer 3 (z-[2]): Original Cutout Portrait aligned with Explore My Work bottom edge */}
            <div
              className="pointer-events-none absolute bottom-0 z-[2] h-[100%] w-[96%] max-w-none flex items-end justify-center"
                style={{
                  left: "var(--photo-x, 38%)",
                  transform: "translateX(-50%) scale(var(--photo-scale, 1))",
                  transformOrigin: "bottom center",
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
                  className="relative h-full w-full flex items-end justify-center"
                >
                  {/* Soft blue glow behind shoulders only */}
                  <div
                    aria-hidden="true"
                    className="absolute top-[36%] left-1/2 -translate-x-1/2 w-[52%] h-[40%] rounded-full pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(0, 163, 255, 0.14) 0%, transparent 70%)",
                    }}
                  />
                  <img
                    src={rifatHeroPhoto}
                    alt="Rifat — AI Consultant & Creative Technologist"
                    className="relative z-10 h-full w-auto max-w-none object-contain object-bottom select-none block"
                  />
                </motion.div>
              </div>

              {/* Layer 5 (z-[3]): Handwritten "Rifat" Signature in clean white space beside portrait */}
              <motion.div
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: 1, rotate: -8 }}
                transition={{ duration: 0.65, delay: 0.35 }}
                aria-label="Rifat signature"
                className="pointer-events-none hidden lg:block absolute -right-2 xl:right-0 top-[42%] z-[3] select-none"
              >
                <span className="block font-['Caveat',cursive] text-[52px] xl:text-[56px] font-bold tracking-tight text-[#111827] dark:text-white leading-none">
                  Rifat
                </span>
                <svg
                  width="86"
                  height="12"
                  viewBox="0 0 86 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="-mt-1 ml-auto text-[#111827] dark:text-white"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9C26 3.5 56 2 84 3"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Intro Modal */}
        <Dialog open={introOpen} onOpenChange={setIntroOpen}>
          <DialogContent className="sm:max-w-lg rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-heading text-2xl">
                Meet <span className="italic text-[#00A3FF]">Rifat360</span>
              </DialogTitle>
              <DialogDescription className="font-body text-base pt-2 leading-relaxed">
                I help businesses replace repetitive manual work with AI
                automation, intelligent voice agents, and custom AI workflows —
                saving 20+ hours every week and turning conversations into
                bookings.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-wrap items-center justify-end gap-3 pt-4">
              <a
                href="#portfolio"
                onClick={() => setIntroOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
              >
                View Case Studies
              </a>
              <a
                href="https://cal.com/rifat-alom-2003/30-min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#00A3FF] hover:bg-[#0090E0] text-white px-5 py-2.5 text-sm font-medium transition-colors"
              >
                Book a 30-Min Call
                <ArrowRight size={15} />
              </a>
            </div>
          </DialogContent>
        </Dialog>
    </section>
  );
}
