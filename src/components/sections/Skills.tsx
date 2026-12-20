import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Target, CalendarDays, Settings, Check, BarChart3 } from "lucide-react";

const problemCards = [
  {
    icon: MessageCircle,
    title: "Never Miss a Customer Again",
    subtext: "Automatically reply to Facebook, WhatsApp & website messages within seconds — 24/7.",
    checks: [
      "Instant replies in 0–10 seconds",
      "Auto lead qualification",
      "Follow-ups on autopilot",
    ],
  },
  {
    icon: Target,
    title: "Stop Wasting Time on Wrong Leads",
    subtext: "AI automatically scores and qualifies every lead — so your sales team only talks to people ready to buy.",
    checks: [
      "Auto lead scoring & qualification",
      "Qualified leads saved to CRM instantly",
      "Instant Telegram & Email notification",
    ],
  },
  {
    icon: CalendarDays,
    title: "Turn Conversations Into Bookings",
    subtext: "Let customers book appointments automatically without back-and-forth messages.",
    checks: [
      "Auto scheduling system",
      "Calendar integration",
      "Automatic reminders sent",
    ],
  },
  {
    icon: Settings,
    title: "Save 20+ Hours Every Week",
    subtext: "Eliminate repetitive manual tasks so you can focus on growing your business.",
    checks: [
      "Task & workflow automation",
      "CRM setup & management",
      "Email & report automation",
    ],
  },
];

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-14 md:py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Expertise
            </span>
            <h2 className="section-title font-heading text-foreground mt-4 mb-6">
              Problems I Solve for Service Businesses
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I don't just build automations — I solve real business problems that cost you time and money.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {problemCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="premium-card p-7"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <card.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-heading font-normal text-foreground">
                    {card.title}
                  </h3>
                </div>
                <p className="text-[15px] font-body text-muted-foreground mb-5">
                  {card.subtext}
                </p>
                <ul className="space-y-2.5">
                  {card.checks.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm font-body text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
