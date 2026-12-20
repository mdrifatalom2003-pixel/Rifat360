import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import messengerWorkflow from "@/assets/messenger-workflow.png.asset.json";
import emailMarketingWorkflow from "@/assets/email-marketing-workflow.png.asset.json";
import leadQualificationWorkflow from "@/assets/lead-qualification-workflow.png.asset.json";
import socialMediaWorkflow from "@/assets/social-media-workflow.png.asset.json";

const projects = [
  {
    num: "01",
    title: "AI Messenger Customer Support Automation",
    workflowImage: messengerWorkflow.url,
    problem: "Businesses miss sales & leads because they can't reply instantly to Facebook messages.",
    solution: "Developed an AI-powered Messenger chatbot that responds instantly and accurately.",
    workflow: [
      "Facebook Messenger webhook receives message",
      "AI Agent generates reply",
      "Custom JavaScript validates JSON response",
      "Message sent via Facebook Graph API",
    ],
    tools: ["n8n", "Webhooks", "Google Gemini AI Agent", "Facebook Graph API", "JavaScript"],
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
    problem: "Sending personalized emails manually from lead lists is slow and error-prone.",
    solution: "Created an end-to-end email marketing automation that sends AI-personalized emails from Google Sheets.",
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
    solution: "Built an AI-powered lead qualification system that scores and categorizes leads automatically.",
    workflow: [
      "New lead added to Google Sheets",
      "AI Agent analyzes lead data",
      "Structured output generated (Qualified / Not Qualified)",
      "Qualified leads saved to Notion CRM",
      "Notifications sent via Telegram & Email",
    ],
    tools: ["n8n", "Google Sheets", "Google Gemini Chat Model", "Notion API", "Telegram API"],
    impact: [
      "Sales team focuses only on high-quality leads",
      "Faster decision-making",
      "Improved conversion rate",
    ],
  },
  {
    num: "04",
    title: "AI-Powered Gmail Labeling System",
    problem: "Business owners receive dozens of emails daily and manually sorting them wastes time.",
    solution: "Built an AI-based Gmail automation that automatically reads incoming emails and applies labels based on content intent.",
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
    problem: "Creating daily social media content is time-consuming for businesses.",
    solution: "Built an AI system that generates social media posts automatically based on structured inputs.",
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
 {title:"HVAC Service Automation",problem:"Manual lead handling leaves inquiries unanswered and bookings untracked.",solution:"Automated lead capture, qualification and follow-ups connected to a CRM.",results:[{metric:"95%",label:"Lead response rate"},{metric:"3x",label:"Bookings"},{metric:"25hrs",label:"Saved weekly"}]},
 {title:"Dental Clinic AI Receptionist",problem:"Patient inquiries arrive outside clinic hours while reception staff are busy.",solution:"A proposed AI voice receptionist for patient questions, availability and appointment scheduling.",results:[{metric:"—",label:"Inquiry coverage"},{metric:"—",label:"Appointments booked"},{metric:"—",label:"Reception time saved"}]},
 {title:"Local Service Business Lead Automation",problem:"Leads arrive across different channels without a consistent follow-up process.",solution:"Centralized lead capture, AI qualification and automated notifications for the sales team.",results:[{metric:"—",label:"Qualified leads"},{metric:"—",label:"Response time"},{metric:"—",label:"Hours saved"}]},
];

export function Work() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState<"projects" | "cases">("projects");

  return (
    <section id="work" className="py-14 md:py-16 bg-secondary/25">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Portfolio
            </span>
            <h2 className="section-title font-heading text-foreground mt-4 mb-6">
              Systems That <em className="text-primary">Make a Difference</em>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Practice projects, personal builds and illustrative case studies.
            </p>

            <div role="tablist" aria-label="Portfolio categories" className="inline-flex rounded-full bg-muted p-1.5 gap-1">
              <button
                role="tab" aria-selected={activeTab === "projects"}
                onClick={() => setActiveTab("projects")}
                className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "projects"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Projects
              </button>
              <button
                role="tab" aria-selected={activeTab === "cases"}
                onClick={() => setActiveTab("cases")}
                className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === "cases"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Case Studies
              </button>
            </div>
          </motion.div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {activeTab === "projects" ? (
              <div className="grid lg:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.num}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="premium-card p-6 md:p-7"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <span className="text-2xl font-heading font-bold text-primary bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center">
                          {project.num}
                        </span>
                        <h3 className="text-xl md:text-2xl font-heading text-foreground">
                          {project.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-muted-foreground shrink-0 mt-1" />
                    </div>

                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-4">Practice / Personal Build</p>
                    {/* Workflow cover image */}
                    {project.workflowImage && (
                      <div className="mb-6 rounded-xl border border-primary/20 bg-secondary/40 overflow-hidden">
                        <img
                          src={project.workflowImage}
                          alt={`${project.title} n8n workflow screenshot`}
                          loading="lazy"
                          className="w-full h-auto object-contain"
                        />
                      </div>
                    )}


                    {/* Problem & Solution */}
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-sm font-medium text-primary mb-2">Problem</h4>
                        <p className="text-sm text-muted-foreground font-body">{project.problem}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-primary mb-2">Solution</h4>
                        <p className="text-sm text-muted-foreground font-body">{project.solution}</p>
                      </div>
                    </div>

                    {/* Workflow & Impact */}
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="text-sm font-medium text-primary mb-3">Workflow Overview</h4>
                        <ol className="space-y-2">
                          {project.workflow.map((step, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground font-body">
                              <span className="text-xs font-bold text-primary bg-primary/10 w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-primary mb-3">Expected Impact</h4>
                        <ul className="space-y-2">
                          {project.impact.map((item, i) => (
                            <li key={i} className="flex items-center gap-2.5 text-sm text-muted-foreground font-body">
                              <Check className="w-4 h-4 text-primary shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>


                    {/* Tools */}
                    <div>
                      <h4 className="text-sm font-medium text-primary mb-3">Tools Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs font-medium px-3 py-1.5 rounded-full border border-primary/30 text-primary bg-primary/5"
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
              <div className="space-y-8">
                {caseStudies.map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.15 }}
                    className="premium-card overflow-hidden"
                  >
                    <div className="p-6 md:p-8">
                      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                        <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                          Client results · Demo data
                        </span>
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-heading text-foreground mb-6">
                        {project.title}
                      </h3>
                      <div className="grid md:grid-cols-3 gap-6 mb-8">
                        <div>
                          <h4 className="text-sm font-medium text-primary mb-2">Before</h4>
                          <p className="text-muted-foreground font-body text-sm">{project.problem}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-primary mb-2">What I Built</h4>
                          <p className="text-muted-foreground font-body text-sm">{project.solution}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-primary mb-2">Results</h4>
                          <div className="space-y-2">
                            {project.results.map((result) => (
                              <div key={result.label} className="flex items-center gap-2">
                                <span className="text-3xl font-heading text-primary">{result.metric}</span>
                                <span className="text-xs text-muted-foreground">{result.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>

    </section>
  );
}
