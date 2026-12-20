import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import messengerWorkflow from "@/assets/messenger-workflow.png.asset.json";
import emailMarketingWorkflow from "@/assets/email-marketing-workflow.png.asset.json";
import leadQualificationWorkflow from "@/assets/lead-qualification-workflow.png.asset.json";
import socialMediaWorkflow from "@/assets/social-media-workflow.png.asset.json";

const projects = [
  {
    num: "01",
    title: "AI Messenger Customer Support Automation",
    workflowImage: messengerWorkflow.url,
    problem:
      "Businesses miss sales & leads because they can't reply instantly to Facebook messages.",
    solution:
      "Developed an AI-powered Messenger chatbot that responds instantly and accurately.",
    workflow: [
      "Facebook Messenger webhook receives message",
      "AI Agent generates reply",
      "Custom JavaScript validates JSON response",
      "Message sent via Facebook Graph API",
    ],
    tools: [
      "n8n",
      "Webhooks",
      "Google Gemini AI Agent",
      "Facebook Graph API",
      "JavaScript",
    ],
    impact: [
      "Instant replies 24/7",
      "Higher lead conversion",
      "No human intervention required",
    ],
  },
  {
    num: "02",
    title: "AI Email Marketing Automation System",
    workflowImage: emailMarketingWorkflow.url,
    problem:
      "Sending personalized emails manually from lead lists is slow and error-prone.",
    solution:
      "Created an end-to-end email marketing automation that sends AI-personalized emails from Google Sheets.",
    workflow: [
      "Leads fetched from Google Sheets",
      "Filter & limit logic applied",
      "AI Agent generates personalized email content",
      "Emails sent automatically via Gmail",
      "Sheet updated to avoid duplicates",
    ],
    tools: ["n8n", "Google Sheets", "Gmail API", "Google Gemini AI Agent"],
    impact: [
      "Fully automated outreach",
      "Consistent follow-ups",
      "Scalable email campaigns",
    ],
  },
  {
    num: "03",
    title: "AI Lead Qualification Agent",
    workflowImage: leadQualificationWorkflow.url,
    problem: "Businesses waste time on low-quality or unqualified leads.",
    solution:
      "Built an AI-powered lead qualification system that scores and categorizes leads automatically.",
    workflow: [
      "New lead added to Google Sheets",
      "AI Agent analyzes lead data",
      "Structured output generated (Qualified / Not Qualified)",
      "Qualified leads saved to Notion CRM",
      "Notifications sent via Telegram & Email",
    ],
    tools: [
      "n8n",
      "Google Sheets",
      "Google Gemini Chat Model",
      "Notion API",
      "Telegram API",
    ],
    impact: [
      "Sales team focuses only on high-quality leads",
      "Faster decision-making",
      "Improved conversion rate",
    ],
  },
  {
    num: "04",
    title: "AI-Powered Gmail Labeling System",
    problem:
      "Business owners receive dozens of emails daily and manually sorting them wastes time.",
    solution:
      "Built an AI-based Gmail automation that automatically reads incoming emails and applies labels based on content intent.",
    workflow: [
      "Gmail Trigger detects new emails",
      "AI Text Classifier (Google Gemini) analyzes email content",
      "Emails are labeled automatically (Priority / Sponsorship / General)",
    ],
    tools: ["n8n", "Gmail API", "Google Gemini Chat Model"],
    impact: [
      "Inbox stays organized automatically",
      "Saves 1–2 hours daily",
      "Faster response to important emails",
    ],
  },
  {
    num: "05",
    title: "AI Social Media Post Generation System",
    workflowImage: socialMediaWorkflow.url,
    problem:
      "Creating daily social media content is time-consuming for businesses.",
    solution:
      "Built an AI system that generates social media posts automatically based on structured inputs.",
    workflow: [
      "Data pulled from Google Sheets",
      "AI Agent generates post content",
      "Content sent to publishing API",
      "Sheet updated after posting",
    ],
    tools: ["n8n", "Google Sheets", "Google Gemini AI Agent", "APIs"],
    impact: [
      "Saves hours of content creation time",
      "Consistent posting",
      "Scalable content workflow",
    ],
  },
];

const caseStudies = [
  {
    title: "Dental Clinic AI Receptionist",
    category: "AI Automation",
    before:
      "The clinic was missing patient inquiries outside business hours and during busy treatment periods, resulting in lost appointment opportunities and increased pressure on reception staff.",
    whatIBuilt:
      "Implemented a fully managed AI Voice Receptionist integrated with the clinic website, phone number, and Google Calendar to automate patient communication, appointment booking, and intake.",
    results: [
      { metric: "24/7", label: "Patient Inquiry Coverage" },
      { metric: "Instant", label: "Appointment Booking" },
      { metric: "80%+", label: "Less Manual Scheduling" },
    ],
  },
  {
    title: "HVAC Service Automation",
    category: "Lead Automation",
    before:
      "Manual lead handling caused up to 40% of inbound service inquiries to fall through the cracks during peak hours.",
    whatIBuilt:
      "Built an automated lead capture, AI qualification, and instant SMS/email follow-up pipeline synced directly with their CRM.",
    results: [
      { metric: "95%", label: "Lead Response Rate" },
      { metric: "3x", label: "Booking Increase" },
      { metric: "25hrs", label: "Saved Weekly" },
    ],
  },
  {
    title: "Fitness Studio AI Integration",
    category: "AI Consulting",
    before:
      "Front-desk staff were overwhelmed with manual class scheduling, reminders, and member follow-up messages.",
    whatIBuilt:
      "Deployed an AI-powered member communication system with smart calendar scheduling and automated retention workflows.",
    results: [
      { metric: "60%", label: "Admin Time Saved" },
      { metric: "35%", label: "Member Retention" },
      { metric: "0", label: "Missed Appointments" },
    ],
  },
];

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<"projects" | "cases">("projects");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-[#00A3FF] transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#00A3FF]">
                Portfolio
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mt-2">
                Real Systems,{" "}
                <span className="italic text-[#00A3FF]">Real Results</span>
              </h1>
            </div>

            <div className="inline-flex self-start sm:self-auto rounded-full bg-secondary/70 dark:bg-muted p-1.5 border border-[#E3EEF8] dark:border-border">
              <button
                type="button"
                onClick={() => setActiveTab("projects")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "projects"
                    ? "bg-[#00A3FF] text-white shadow-md shadow-[#00A3FF]/25"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("cases")}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "cases"
                    ? "bg-[#00A3FF] text-white shadow-md shadow-[#00A3FF]/25"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Case Studies
              </button>
            </div>
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "projects" ? (
              <div className="space-y-6">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.num}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    className="bg-card rounded-[20px] p-6 sm:p-8 border border-[#E3EEF8] dark:border-white/[0.08] shadow-soft"
                  >
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <span className="text-xl font-heading font-bold text-[#00A3FF] bg-[#00A3FF]/10 w-11 h-11 rounded-xl flex items-center justify-center shrink-0">
                          {project.num}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-heading font-semibold text-foreground">
                          {project.title}
                        </h2>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground shrink-0 mt-1" />
                    </div>

                    {project.workflowImage && (
                      <div className="mb-6 rounded-xl border border-[#E3EEF8] dark:border-border bg-secondary/30 overflow-hidden">
                        <img
                          src={project.workflowImage}
                          alt={`${project.title} n8n workflow screenshot`}
                          loading="lazy"
                          onError={(e) => {
                            const wrapper = e.currentTarget.parentElement;
                            if (wrapper) wrapper.style.display = "none";
                          }}
                          className="w-full h-auto object-contain"
                        />
                      </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#00A3FF] mb-2">
                          Problem
                        </h3>
                        <p className="text-sm text-muted-foreground font-body leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#00A3FF] mb-2">
                          Solution
                        </h3>
                        <p className="text-sm text-muted-foreground font-body leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#00A3FF] mb-3">
                          Workflow
                        </h3>
                        <ol className="space-y-2">
                          {project.workflow.map((step, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-muted-foreground font-body"
                            >
                              <span className="text-xs font-bold text-[#00A3FF] bg-[#00A3FF]/10 w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#00A3FF] mb-3">
                          Impact
                        </h3>
                        <ul className="space-y-2">
                          {project.impact.map((item, i) => (
                            <li
                              key={i}
                              className="flex items-center gap-2.5 text-sm text-muted-foreground font-body"
                            >
                              <Check className="w-4 h-4 text-[#00A3FF] shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#00A3FF] mb-3">
                        Tools
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs font-medium px-3 py-1.5 rounded-full border border-[#00A3FF]/25 text-[#00A3FF] bg-[#00A3FF]/5"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                {caseStudies.map((study, index) => (
                  <motion.div
                    key={study.title}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                    className="bg-card rounded-[20px] p-6 sm:p-7 border border-[#E3EEF8] dark:border-white/[0.08] shadow-soft flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="text-xs font-medium text-[#00A3FF] bg-[#00A3FF]/10 px-3 py-1 rounded-full">
                          {study.category}
                        </span>
                        <span className="text-[11px] font-medium text-muted-foreground bg-secondary px-2.5 py-1 rounded-full border border-[#E3EEF8] dark:border-border">
                          Demo data
                        </span>
                      </div>

                      <h2 className="font-heading text-2xl font-semibold text-foreground mb-5">
                        {study.title}
                      </h2>

                      <div className="space-y-4 mb-6">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#00A3FF] mb-1.5">
                            Before
                          </h3>
                          <p className="text-sm text-muted-foreground font-body leading-relaxed">
                            {study.before}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#00A3FF] mb-1.5">
                            What I Built
                          </h3>
                          <p className="text-sm text-muted-foreground font-body leading-relaxed">
                            {study.whatIBuilt}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E3EEF8] dark:border-border">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#00A3FF] mb-3">
                        Results
                      </h3>
                      <div className="grid grid-cols-3 gap-2">
                        {study.results.map((result) => (
                          <div key={result.label} className="text-center">
                            <div className="font-heading text-xl font-bold text-foreground">
                              {result.metric}
                            </div>
                            <div className="text-[11px] text-muted-foreground leading-tight mt-0.5">
                              {result.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
