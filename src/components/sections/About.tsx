import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  BarChart2,
  Mic,
  Play,
  Settings,
} from "lucide-react";

const services = [
  {
    icon: Settings,
    title: "AI Automation",
    description: "Streamline workflows and boost productivity.",
  },
  {
    icon: Mic,
    title: "AI Voice Agents",
    description: "Build intelligent voice solutions for your business.",
  },
  {
    icon: Play,
    title: "AI Video Ads",
    description: "Create high-impact AI-powered video content.",
    fillIcon: true,
  },
  {
    icon: BarChart2,
    title: "Consultation & Strategy",
    description: "Get expert advice on AI transformation.",
  },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-16 md:py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div
          ref={ref}
          className="grid lg:grid-cols-[1.04fr_0.96fr] gap-10 lg:gap-0 items-stretch"
        >
          {/* Left Side: Visual Card + About Me Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="grid sm:grid-cols-[0.86fr_1.14fr] gap-7 items-stretch lg:pr-10"
          >
            {/* Futuristic Architectural Silhouette Visual Card */}
            <div className="relative mx-auto sm:mx-0 w-full max-w-[260px] sm:max-w-none h-full min-h-[340px]">
              <div className="relative h-full min-h-[340px] rounded-[20px] overflow-hidden border border-[#E3EEF8] dark:border-border shadow-soft bg-[#0B1220]">
                <svg
                  viewBox="0 0 300 400"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full object-cover"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="corridorGlow"
                      x1="150"
                      y1="0"
                      x2="150"
                      y2="340"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#E0F2FE" />
                      <stop offset="45%" stopColor="#7DD3FC" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#0B1220" stopOpacity="0.95" />
                    </linearGradient>
                    <linearGradient
                      id="wallLeft"
                      x1="0"
                      y1="0"
                      x2="120"
                      y2="200"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#1E293B" />
                      <stop offset="100%" stopColor="#334155" />
                    </linearGradient>
                    <linearGradient
                      id="wallRight"
                      x1="300"
                      y1="0"
                      x2="180"
                      y2="200"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#0F172A" />
                      <stop offset="100%" stopColor="#1E293B" />
                    </linearGradient>
                  </defs>

                  <rect width="300" height="400" fill="#0B1220" />
                  <polygon points="0,0 132,72 132,292 0,360" fill="url(#wallLeft)" />
                  <polygon points="300,0 168,72 168,292 300,360" fill="url(#wallRight)" />
                  <rect x="132" y="72" width="36" height="220" fill="url(#corridorGlow)" />
                  <polygon points="0,360 132,292 168,292 300,360 300,400 0,400" fill="#CBD5E1" opacity="0.22" />

                  {/* Perspective architectural ribs */}
                  <line x1="28" y1="15" x2="28" y2="345" stroke="#94A3B8" strokeOpacity="0.25" strokeWidth="1.5" />
                  <line x1="64" y1="35" x2="64" y2="327" stroke="#94A3B8" strokeOpacity="0.25" strokeWidth="1.5" />
                  <line x1="98" y1="53" x2="98" y2="310" stroke="#94A3B8" strokeOpacity="0.25" strokeWidth="1.5" />
                  <line x1="272" y1="15" x2="272" y2="345" stroke="#00A3FF" strokeOpacity="0.3" strokeWidth="1.5" />
                  <line x1="236" y1="35" x2="236" y2="327" stroke="#00A3FF" strokeOpacity="0.3" strokeWidth="1.5" />
                  <line x1="202" y1="53" x2="202" y2="310" stroke="#00A3FF" strokeOpacity="0.3" strokeWidth="1.5" />

                  {/* Subtle silhouette */}
                  <ellipse cx="150" cy="306" rx="18" ry="4" fill="#020617" opacity="0.45" />
                  <circle cx="150" cy="240" r="7" fill="#0F172A" />
                  <path
                    d="M140 250C140 247 160 247 160 250L158 278L155 304H151L150 282L149 304H145L142 278L140 250Z"
                    fill="#0F172A"
                  />
                </svg>
              </div>
              {/* Blue accent square at bottom-left corner matching reference */}
              <div
                aria-hidden="true"
                className="absolute -left-3 bottom-5 h-7 w-7 rounded-md bg-[#00A3FF] shadow-md shadow-[#00A3FF]/30"
              />
            </div>

            {/* About Me Text */}
            <div className="text-left flex flex-col justify-between h-full py-0.5">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    About Me
                  </span>
                  <span className="h-[2px] w-7 rounded-full bg-[#00A3FF]" />
                </div>

                <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground leading-tight mb-1">
                  Rifat360
                </h2>
                <p className="font-heading italic text-xl sm:text-2xl text-[#00A3FF] leading-snug mb-5">
                  AI Consultant &amp;
                  <br />
                  Creative Technologist
                </p>

                <p className="font-body text-[15px] leading-relaxed text-muted-foreground mb-6">
                  I help businesses leverage the power of AI — from automation
                  systems built with n8n, Google Gemini, and custom APIs to
                  intelligent voice agents and next-gen digital experiences.
                </p>
              </div>

              <div>
                <a
                  href="#portfolio"
                  className="group inline-flex items-center gap-3 rounded-full border border-[#E3EEF8] dark:border-border bg-card pl-5 pr-2 py-1.5 text-sm font-medium text-foreground shadow-soft hover:border-[#00A3FF]/40 hover:shadow-elevated transition-all duration-300"
                >
                  <span>Learn More</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#00A3FF]/30 text-[#00A3FF] group-hover:bg-[#00A3FF] group-hover:text-white transition-colors">
                    <ArrowRight size={14} />
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Side: What I Do — Services 2x2 Grid */}
          <motion.div
            id="services"
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
            className="scroll-mt-24 flex flex-col justify-center lg:pl-10 lg:border-l-[3px] lg:border-[#B8D4EE] dark:lg:border-white/25"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                What I Do
              </span>
              <span className="h-[2px] w-7 rounded-full bg-[#00A3FF]" />
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground mb-5">
              Services
            </h2>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.15 + index * 0.06 }}
                  className="bg-card rounded-[16px] p-5 border border-[#E3EEF8] dark:border-white/[0.08] shadow-soft"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#00A3FF]/10 flex items-center justify-center mb-3">
                    <service.icon
                      className={`w-4.5 h-4.5 text-[#00A3FF] ${
                        service.fillIcon ? "fill-[#00A3FF]" : ""
                      }`}
                    />
                  </div>
                  <h3 className="font-body text-[15px] font-bold text-foreground mb-1">
                    {service.title}
                  </h3>
                  <p className="font-body text-[13px] leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
