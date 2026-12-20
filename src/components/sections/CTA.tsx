import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Calendar, Mail } from "lucide-react";

const CALENDAR_URL = "https://cal.com/rifat-alom-2003/30-min";
const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&to=mdrifatalom2003@gmail.com&su=Project%20Inquiry%20from%20Portfolio";

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-10 md:py-14 bg-background scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[24px] border border-[#E3EEF8] dark:border-white/[0.08] bg-card shadow-soft"
          style={{
            background:
              "linear-gradient(120deg, rgba(0, 163, 255, 0.05) 0%, rgba(255, 255, 255, 0) 55%, rgba(0, 163, 255, 0.04) 100%)",
          }}
        >
          <div className="grid lg:grid-cols-[0.42fr_0.58fr] items-center">
            {/* Left 3D Blue Ribbon Graphic */}
            <div className="relative h-44 sm:h-52 lg:h-full min-h-[190px] overflow-hidden">
              <svg
                viewBox="0 0 480 260"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full object-cover"
                preserveAspectRatio="xMinYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ctaRibbon1" x1="20" y1="220" x2="380" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0284C7" />
                    <stop offset="50%" stopColor="#00A3FF" />
                    <stop offset="100%" stopColor="#7DD3FC" />
                  </linearGradient>
                  <linearGradient id="ctaRibbon2" x1="60" y1="40" x2="420" y2="240" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="60%" stopColor="#00A3FF" />
                    <stop offset="100%" stopColor="#0369A1" />
                  </linearGradient>
                </defs>
                <path
                  d="M-30 250 C 40 110, 165 25, 285 70 C 370 102, 405 190, 465 265 L 385 265 C 335 195, 300 132, 235 112 C 155 88, 82 148, 35 250 Z"
                  fill="url(#ctaRibbon1)"
                  opacity="0.92"
                />
                <path
                  d="M15 265 C 95 140, 210 105, 325 160 C 380 186, 425 225, 455 265 L 395 265 C 362 222, 315 192, 265 178 C 185 156, 120 190, 75 265 Z"
                  fill="url(#ctaRibbon2)"
                  opacity="0.88"
                />
              </svg>
            </div>

            {/* Right Content */}
            <div className="p-7 sm:p-10 lg:py-12 lg:pr-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#00A3FF] mb-2">
                  Let&apos;s Collaborate
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground leading-tight mb-2">
                  Have a project in{" "}
                  <span className="italic text-[#00A3FF]">mind?</span>
                </h2>
                <p className="font-body text-sm sm:text-base text-muted-foreground mb-6">
                  Let&apos;s discuss how AI can help you grow.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href={CALENDAR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#00A3FF] hover:bg-[#0090E0] text-white px-6 py-3 text-sm font-medium shadow-md shadow-[#00A3FF]/25 hover:shadow-lg hover:shadow-[#00A3FF]/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Calendar size={16} />
                    Schedule a Call
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      window.open(
                        GMAIL_COMPOSE_URL,
                        "_blank",
                        "noopener,noreferrer"
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[#E3EEF8] dark:border-border bg-card hover:border-[#00A3FF]/40 text-foreground px-6 py-3 text-sm font-medium shadow-soft transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Mail size={16} className="text-[#00A3FF]" />
                    Send an Email
                  </button>
                </div>
              </div>

              <a
                href={CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Schedule a call"
                className="hidden xl:flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A3FF] hover:bg-[#0090E0] text-white shadow-lg shadow-[#00A3FF]/25 transition-all duration-300 hover:scale-105"
              >
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
