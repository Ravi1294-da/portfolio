"use client";
import { motion } from "framer-motion";
import { ShardBackground } from "./ShardBackground";

const categories = [
  {
    label: "BI and Visualization",
    color: "#FFC627",
    skills: [
      "Tableau",
      "Power BI",
      "Alteryx",
      "Power Query",
      "Looker",
      "Amazon QuickSight",
    ],
  },
  {
    label: "Databases and Warehouses",
    color: "#60a5fa",
    skills: [
      "SQL / PostgreSQL",
      "AWS Redshift",
      "Snowflake",
      "Azure Synapse Analytics",
      "MySQL",
      "Amazon Athena",
    ],
  },
  {
    label: "Programming and ETL",
    color: "#34d399",
    skills: [
      "Python",
      "SQL (CTEs, Window Functions)",
      "VBA Macros",
      "SSIS",
      "DBT Core",
      "Azure Data Factory",
    ],
  },
  {
    label: "Automation and Integration",
    color: "#f472b6",
    skills: [
      "Power Automate",
      "Selenium",
      "Tableau REST API",
      "Gmail OAuth 2.0",
      "Google Apps Script",
      "Salesforce CRM",
    ],
  },
  {
    label: "Cloud and DevOps",
    color: "#a78bfa",
    skills: [
      "AWS (Redshift, S3, EMR, Athena)",
      "Azure",
      "Git / GitHub",
      "SharePoint",
      "ServiceNow",
      "JIRA",
    ],
  },
  {
    label: "Data Modeling and Governance",
    color: "#fb923c",
    skills: [
      "Star Schema",
      "Snowflake Schema",
      "Dimensional Modeling",
      "Microsoft Purview",
      "Data Validation",
      "Agile / Waterfall",
    ],
  },
];

export const Skills = () => {
  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 relative z-20">
      <ShardBackground />
      <div className="max-w-7xl mx-auto relative z-10">

        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-mono tracking-[4px] text-zinc-400 uppercase">06 / Skills</span>
          <div className="flex-1 h-px bg-zinc-800" />
        </div>

        <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-16 text-right">
          Technical<br />
          <span style={{ color: "#FFC627" }}>Arsenal</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className="border border-zinc-800 bg-zinc-900/40 backdrop-blur-md rounded-2xl p-7"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: cat.color }} />
                <span className="font-mono text-xs tracking-widest uppercase" style={{ color: cat.color }}>
                  {cat.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="text-xs font-mono px-2.5 py-1 rounded-full border border-zinc-700 text-zinc-300">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};