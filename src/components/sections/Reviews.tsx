import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, User } from "lucide-react";

const numbers = [
  { value: "20+", label: "Systems Built" },
  { value: "0–10 sec", label: "Response Time" },
  { value: "$2K+", label: "Saved Monthly" },
];

export function Reviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="insights" className="py-10 md:py-14 bg-background scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-[1.55fr_1fr] gap-6 items-stretch"
        >
          {/* Left Card: By the Numbers */}
          <div className="bg-card rounded-[20px] p-6 sm:p-8 border border-[#E3EEF8] dark:border-white/[0.08] shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="sm:max-w-[190px]">
              <h3 className="font-body text-base font-bold text-[#00A3FF] mb-1">
                By the Numbers
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                A track record of real results.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 flex-1 sm:border-l sm:border-[#E3EEF8] dark:sm:border-border sm:pl-6">
              {numbers.map((item, idx) => (
                <div
                  key={item.label}
                  className={`text-center ${
                    idx > 0
                      ? "border-l border-[#E3EEF8] dark:border-border pl-3 sm:pl-4"
                      : ""
                  }`}
                >
                  <div className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                    {item.value}
                  </div>
                  <div className="font-body text-xs sm:text-sm text-muted-foreground mt-1">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card: Testimonial */}
          <div className="bg-card rounded-[20px] p-6 sm:p-7 border border-[#E3EEF8] dark:border-white/[0.08] shadow-soft flex items-center gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#E3EEF8]/60 dark:bg-secondary text-muted-foreground">
              <User className="w-7 h-7" />
            </div>
            <div>
              <Quote className="w-5 h-5 text-[#00A3FF] mb-1.5 fill-[#00A3FF]/20" />
              <p className="font-body text-sm sm:text-[15px] text-foreground leading-relaxed mb-1.5">
                &ldquo;Rifat360 delivers exceptional AI solutions. Highly
                recommended!&rdquo;
              </p>
              <p className="font-body text-xs font-medium text-muted-foreground">
                — Happy Client
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
