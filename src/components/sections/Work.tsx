import { motion, useInView } from "framer-motion";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

import messengerWorkflow from "@/assets/messenger-workflow.png";
import emailMarketingWorkflow from "@/assets/email-marketing-workflow.png";
import leadQualificationWorkflow from "@/assets/lead-qualification-workflow.png";
import socialMediaWorkflow from "@/assets/social-media-workflow.png";

const featuredProjects = [
  {
    title: "AI Voice Receptionist",
    subtitle: "Smart call handling with AI",
    theme: "voice",
  },
  {
    title: "AI Content Creation",
    subtitle: "Next-gen content pipeline",
    theme: "content",
  },
  {
    title: "AI Automation Suite",
    subtitle: "Automate. Scale. Grow.",
    theme: "suite",
  },
];

function FeaturedCardVisual({ theme }: { theme: string }) {
  if (theme === "voice") {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="fv1" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#fv1)" />
        <circle cx="240" cy="40" r="90" fill="#7DD3FC" opacity="0.25" />
        <rect x="115" y="18" width="90" height="150" rx="16" fill="#0B192C" stroke="#7DD3FC" strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="160" cy="76" r="22" fill="#00A3FF" opacity="0.25" />
        <circle cx="160" cy="76" r="14" fill="#00A3FF" />
        <rect x="135" y="112" width="50" height="6" rx="3" fill="#94A3B8" opacity="0.6" />
        <rect x="142" y="124" width="36" height="5" rx="2.5" fill="#64748B" opacity="0.5" />
      </svg>
    );
  }
  if (theme === "content") {
    return (
      <svg viewBox="0 0 320 180" className="w-full h-full object-cover" aria-hidden="true">
        <defs>
          <linearGradient id="fv2" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#030712" />
            <stop offset="100%" stopColor="#0C4A6E" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#fv2)" />
        <path d="M0 120 Q80 60 160 110 T320 90 L320 180 L0 180 Z" fill="#00A3FF" opacity="0.25" />
        <path d="M0 135 Q95 75 180 120 T320 105" stroke="#38BDF8" strokeWidth="2" fill="none" opacity="0.85" />
        <path d="M0 148 Q105 90 190 132 T320 118" stroke="#00A3FF" strokeWidth="1.5" fill="none" opacity="0.65" />
        <path d="M0 110 Q75 50 155 95 T320 78" stroke="#7DD3FC" strokeWidth="1.5" fill="none" opacity="0.45" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full object-cover" aria-hidden="true">
      <defs>
        <linearGradient id="fv3" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#fv3)" />
      <rect x="65" y="42" width="190" height="106" rx="10" fill="#0F172A" />
      <rect x="73" y="50" width="174" height="88" rx="4" fill="#0B192C" />
      <circle cx="160" cy="94" r="24" fill="#00A3FF" opacity="0.22" />
      <circle cx="160" cy="94" r="10" fill="#38BDF8" />
      <path d="M40 150 L280 150 L292 162 L28 162 Z" fill="#94A3B8" />
    </svg>
  );
}

export function Work() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="portfolio"
      className="py-14 md:py-20 bg-background scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Featured Projects Preview Row ("Projects That Inspire") */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-[0.3fr_0.7fr] gap-8 lg:gap-10 items-center"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Featured Projects
              </span>
              <span className="h-[2px] w-7 rounded-full bg-[#00A3FF]" />
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground leading-[1.1] mb-3">
              Projects
              <br />
              That <span className="italic text-[#00A3FF]">Inspire</span>
            </h2>
            <p className="font-body text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
              Real-world solutions.
              <br />
              Measurable impact.
            </p>
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-3 rounded-full border border-[#E3EEF8] dark:border-border bg-card pl-5 pr-2 py-1.5 text-sm font-medium text-foreground shadow-soft hover:border-[#00A3FF]/40 hover:shadow-elevated transition-all duration-300"
            >
              <span>View All Projects</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#00A3FF]/30 text-[#00A3FF] group-hover:bg-[#00A3FF] group-hover:text-white transition-colors">
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            {featuredProjects.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.08 * idx }}
              >
                <Link
                  to="/portfolio"
                  className="group block bg-card rounded-[20px] overflow-hidden border border-[#E3EEF8] dark:border-white/[0.08] shadow-soft"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <FeaturedCardVisual theme={item.theme} />
                  </div>
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-body text-sm sm:text-[15px] font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="font-body text-xs text-muted-foreground mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#00A3FF]/30 text-[#00A3FF] group-hover:bg-[#00A3FF] group-hover:text-white transition-colors">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
