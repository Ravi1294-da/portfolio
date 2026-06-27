"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChartBackground } from "./ChartBackground";

type Project = {
  id: number;
  title: string;
  tags: string[];
  company: string;
  companyColor: string;
  impact: string;
  impactSub: string;
  metric: number;
  description: string;
  filter: "Analytics";
  github: string;
  tableau: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Medicare Claims Analytics",
    tags: ["Python", "SQL", "BigQuery", "dbt", "Tableau"],
    company: "Healthcare BI",
    companyColor: "#60a5fa",
    impact: "1.2M+ Records",
    impactSub: "Healthcare analytics pipeline",
    metric: 96,
    description:
      "Built an end-to-end healthcare analytics solution using CMS Medicare claims data. Designed a cloud data warehouse in Google BigQuery, created dbt transformation models, performed data quality validation, and developed an executive Tableau dashboard for claims analysis.",
    filter: "Analytics",
    github: "https://github.com/Ravi1294-da/medicare-claims-analytics",
    tableau:
      "https://public.tableau.com/views/medicare_claims_analytics_dashboard/MedicareClaimsDashboard?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
  },
  {
    id: 2,
    title: "Retail Sales Data Warehouse",
    tags: ["Python", "PostgreSQL", "SQL", "Tableau"],
    company: "Retail BI",
    companyColor: "#34d399",
    impact: "$2.3M Revenue",
    impactSub: "Executive KPI dashboard",
    metric: 92,
    description:
      "Developed a complete retail analytics pipeline using Python, PostgreSQL, SQL, and Tableau. Built an analytics-ready data warehouse and executive dashboard to track revenue, profit, customer segments, and product performance.",
    filter: "Analytics",
    github: "https://github.com/Ravi1294-da/retail-sales-data-warehouse",
    tableau:
      "https://public.tableau.com/views/Retailssalesdashboard_17825037715210/ExecutiveSalesDashboard?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
  },
];

const FILTERS = ["All", "Analytics"] as const;
type Filter = (typeof FILTERS)[number];

export const Projects = () => {
  const [active, setActive] = useState<Filter>("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.filter === active);

  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 relative z-20">
      <ChartBackground color="168, 85, 247" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-mono tracking-[4px] text-zinc-500 uppercase">
            02 / Projects
          </span>
          <div className="flex-1 h-px bg-zinc-800" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <h3 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
            Selected
            <br />
            <span style={{ color: "#FFC627" }}>Projects</span>
          </h3>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-mono border transition-all ${
                  active === f
                    ? "bg-white text-black border-white"
                    : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -6 }}
                className="group relative border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl rounded-2xl p-7 flex flex-col gap-5 hover:border-zinc-600 transition-colors overflow-hidden"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-zinc-700 text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span
                    className="text-xs font-mono font-bold px-3 py-1 rounded-full shrink-0"
                    style={{
                      background: project.companyColor + "18",
                      color: project.companyColor,
                      border: `1px solid ${project.companyColor}40`,
                    }}
                  >
                    {project.company}
                  </span>
                </div>

                <h4 className="text-xl font-bold tracking-tight text-white leading-snug">
                  {project.title}
                </h4>

                <p className="text-zinc-400 text-sm leading-relaxed flex-1">
                  {project.description}
                </p>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <div>
                      <span className="text-white font-bold text-sm">
                        {project.impact}
                      </span>
                      <span className="text-zinc-500 text-xs ml-2">
                        {project.impactSub}
                      </span>
                    </div>
                    <span
                      className="font-mono text-xs"
                      style={{ color: project.companyColor }}
                    >
                      {project.metric}%
                    </span>
                  </div>

                  <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${project.metric}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{ background: project.companyColor }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-zinc-700 px-4 py-2 text-sm text-white hover:border-zinc-500 hover:bg-white/5 transition"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.tableau}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-sm font-medium text-black hover:bg-zinc-200 transition"
                  >
                    Tableau Dashboard
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};