import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  BarChart3,
  CalendarDays,
  Check,
  MessageCircle,
  Settings,
  Target,
} from "lucide-react";

const problemCards = [
  {
    icon: MessageCircle,
    title: "Never Miss a Customer Again",
    subtext:
      "Automatically reply to Facebook, WhatsApp & website messages within seconds — 24/7.",
    checks: [
      "Instant replies in 0–10 seconds",
      "Auto lead qualification",
      "Follow-ups on autopilot",
    ],
  },
  {
    icon: Target,
    title: "Stop Wasting Time on Wrong Leads",
    subtext:
      "AI automatically scores and qualifies every lead — so your sales team only talks to people ready to buy.",
    checks: [
      "Auto lead scoring & qualification",
      "Qualified leads saved to CRM instantly",
      "Instant Telegram & Email notification",
    ],
  },
  {
    icon: CalendarDays,
    title: "Turn Conversations Into Bookings",
    subtext:
      "Let customers book appointments automatically without back-and-forth messages.",
    checks: [
      "Auto scheduling system",
      "Calendar integration",
      "Automatic reminders sent",
    ],
  },
  {
    icon: Settings,
    title: "Save 20+ Hours Every Week",
    subtext:
      "Eliminate repetitive manual tasks so you can focus on growing your business.",
    checks: [
      "Task & workflow automation",
      "CRM setup & management",
      "Email & report automation",
    ],
  },
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      className="py-16 md:py-24 bg-[#F8FBFF] dark:bg-secondary/20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#00A3FF]" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#00A3FF]">
              Real Business Outcomes
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[#00A3FF]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            Problems I <span className="italic text-[#00A3FF]">Solve</span>
          </h2>
          <p className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed">
            I don&apos;t just build automations — I solve real business problems
            that cost you time, leads, and revenue.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {problemCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.08 * index }}
              className="bg-card rounded-[20px] p-7 sm:p-8 border border-[#E3EEF8] dark:border-white/[0.08] shadow-soft"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#00A3FF]/10 flex items-center justify-center flex-shrink-0">
                  <card.icon className="w-6 h-6 text-[#00A3FF]" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-semibold text-foreground">
                  {card.title}
                </h3>
              </div>

              <p className="font-body text-[15px] text-muted-foreground leading-relaxed mb-5">
                {card.subtext}
              </p>

              <ul className="space-y-2.5">
                {card.checks.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#00A3FF]/10 text-[#00A3FF] flex-shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm font-body text-foreground/85">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Result Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 rounded-2xl bg-card border border-[#E3EEF8] dark:border-border shadow-soft px-6 py-4 text-center"
        >
          <p className="text-sm sm:text-base font-body font-medium text-foreground flex items-center justify-center gap-2.5 flex-wrap">
            <BarChart3 className="w-5 h-5 text-[#00A3FF]" />
            <span>Average client results:</span>
            <span className="text-[#00A3FF] font-semibold">3x more leads</span>
            <span className="text-muted-foreground">•</span>
            <span className="text-[#00A3FF] font-semibold">
              25hrs saved/week
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="text-[#00A3FF] font-semibold">
              0–10 sec response time
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
