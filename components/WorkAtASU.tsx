"use client";
import { motion } from "framer-motion";
import { HexagonBackground } from "./HexagonBackground";
import { FlowDiagram, type FlowStep } from "./FlowDiagram";
import { SampleScreen, type SampleKind } from "./SampleScreen";

type CaseStudy = {
  title: string;
  summary: string;
  steps: FlowStep[];
  problem: string;
  built: string;
  result: string;
  tools: string[];
  sample: SampleKind;
};

const caseStudies: CaseStudy[] = [
  {
    title: "Admissions & Enrollment Dashboard",
    summary:
      "An interactive report following about 150,000 applications from application through enrollment and graduation.",
    steps: [
      { label: "University Data Warehouse", sub: "AWS Redshift", icon: "database" },
      { label: "4 SQL Queries", icon: "document" },
      { label: "Alteryx Workflow", icon: "gear" },
      { label: "Python Script", icon: "code" },
      { label: "Interactive HTML Report", sub: "KPI cards, charts, school drill-downs", icon: "chart" },
      { label: "Validated against Census & Registrar", icon: "check" },
    ],
    problem:
      "The college needed one reliable view of its admissions funnel, from application through enrollment and graduation, with numbers that match the university's official census and Registrar figures.",
    built:
      "An Alteryx workflow that runs four SQL queries against the university data warehouse (AWS Redshift, PeopleSoft-sourced data) and a Python script that generates an interactive HTML report with KPI cards, Plotly charts, enrollment trends, and school-level drill-downs, plus privacy-conscious downloads.",
    result:
      "Tracks approximately 150,000 applications since 2018 in a single report; figures are being validated against official census and Registrar data. Status: in development.",
    tools: ["SQL", "AWS Redshift", "Alteryx", "Python", "Plotly", "HTML"],
    sample: "dashboard",
  },
  {
    title: "Python Automation Tools for Staff",
    summary:
      "Four deployed desktop applications, with two more in development, that turn hours of manual work into minutes.",
    steps: [
      { label: "Staff Request", icon: "envelope" },
      { label: "Requirements & Specs", icon: "document" },
      { label: "Python GUI App", sub: "input validation, access-code control", icon: "window" },
      { label: "Demo & Feedback", icon: "user" },
      { label: "Deployed Tool + User Guide", icon: "gear" },
      { label: "Task done in minutes", icon: "check" },
    ],
    problem:
      "Staff spent hours on recurring manual tasks such as processing Excel files and sending personalized communications.",
    built:
      "Python applications with simple graphical interfaces, including input screens that validate entries before processing and an access-code control that requires renewal every 60 days or 15 runs. One tool processes Excel data and generates personalized emails for 450+ recipients. I gather requirements, demo each tool to users, collect feedback, and write user guides and training materials.",
    result: "Recurring staff tasks reduced from hours to minutes; non-technical staff run the tools on their own.",
    tools: ["Python", "GUI development", "Excel automation", "input validation"],
    sample: "app",
  },
  {
    title: "Automated Tableau Report Distribution",
    summary: "Scheduled PDF export and email delivery of Tableau dashboards with no manual steps.",
    steps: [
      { label: "Tableau Server Dashboards", icon: "chart" },
      { label: "Tableau Server REST API", sub: "PDF export", icon: "gear" },
      { label: "Python Workflow", icon: "code" },
      { label: "Gmail API", sub: "OAuth 2.0", icon: "envelope" },
      { label: "Stakeholders' Inboxes", sub: "on schedule", icon: "user" },
    ],
    problem: "Dashboard PDFs were exported and emailed to stakeholders by hand, which was slow and inconsistent.",
    built:
      "A Python workflow that exports Tableau Server dashboards as PDFs through the Tableau Server REST API and distributes them through the Gmail API with OAuth 2.0 authentication.",
    result: "Replaced a manual distribution process with consistent, on-schedule delivery to stakeholders.",
    tools: ["Python", "Tableau Server REST API", "Gmail API", "OAuth 2.0"],
    sample: "email",
  },
];

function Block({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div>
      <h5 className="text-xs font-mono tracking-widest uppercase mb-1.5" style={{ color: "#FFC627" }}>
        {heading}
      </h5>
      <p className="text-zinc-300 text-sm leading-relaxed">{children}</p>
    </div>
  );
}

export const WorkAtASU = () => {
  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 relative z-20">
      <HexagonBackground color="255, 198, 39" />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-mono tracking-[4px] text-zinc-400 uppercase">03 / Work at ASU</span>
          <div className="flex-1 h-px bg-zinc-800" />
        </div>
        <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 leading-none">
          Work at <span style={{ color: "#FFC627" }}>ASU</span>
        </h3>
        <p className="text-sm text-zinc-400 mb-12">
          Diagrams show how each solution works. Pictures are mock-ups with made-up numbers. No student data is displayed, in line with FERPA.
        </p>

        <div className="space-y-8">
          {caseStudies.map((cs, i) => (
            <motion.article
              key={cs.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="border border-zinc-800 bg-zinc-900/50 rounded-2xl p-7 flex flex-col gap-6 hover:border-zinc-600 transition-colors"
            >
              <div>
                <h4 className="text-xl md:text-2xl font-bold tracking-tight text-white leading-snug">{cs.title}</h4>
                <p className="text-zinc-400 text-sm mt-2 leading-relaxed">{cs.summary}</p>
              </div>

              <FlowDiagram title={cs.title} steps={cs.steps} />

              <div className="max-w-md w-full mx-auto"><SampleScreen kind={cs.sample} /></div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Block heading="The Problem">{cs.problem}</Block>
                <Block heading="What I Built">{cs.built}</Block>
                <Block heading="The Result">{cs.result}</Block>
              </div>

              <div className="pt-4 border-t border-zinc-800">
                <h5 className="text-xs font-mono tracking-widest uppercase mb-2 text-zinc-400">Tools</h5>
                <div className="flex flex-wrap gap-2">
                  {cs.tools.map((t) => (
                    <span key={t} className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-zinc-700 text-zinc-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
