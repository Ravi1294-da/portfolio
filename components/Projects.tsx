"use client";

import { motion } from "framer-motion";
import { ChartBackground } from "./ChartBackground";

const projects = [
  { 
    id: 1, 
    title: "Executive Reporting Dashboard", 
    category: "Tableau • Alteryx • Python", 
    year: "ASU",
    description: "I developed a fully automated Alteryx and Python pipeline at ASU to pull live enrollment data and generate branded 3-page PDF reports. These reports compare CISA to all other ASU veteran students across gender, age, geography, and academic profile. The system then automatically downloads the Tableau dashboard and delivers everything directly to stakeholders via Gmail OAuth with zero manual effort required."
  },
  { 
    id: 2, 
    title: "Automated Stakeholder Communication System", 
    category: "Python • Excel/GUI", 
    year: "Automation",
    description: "I designed and built a desktop application with a custom GUI that allows non-technical stakeholders to select an Excel file and trigger a complete workflow with a single click. The system automatically sends personalized pay emails to every faculty member and delivers color-coded Excel summary reports to each supervisor via Outlook."
  },
  { 
    id: 3, 
    title: "Web Scraping & Data Automation Bot", 
    category: "Python • Selenium", 
    year: "Pipeline",
    description: "I created a Selenium bot that automatically logs into ASU's analytics portal, handles the required MFA authentication, and navigates through report filters to download the Master List. The bot then cleans and transforms the data before uploading it directly to Google Drive on a completely hands-free schedule."
  },
  {
    id: 4,
    title: "Advanced Tableau Dashboard Suite",
    category: "TABLEAU • DATA VISUALIZATION",
    year: "Tableau",
    description: "Built a suite of innovative high-impact Tableau dashboards featuring advanced calculated fields, dynamic parameters, and custom chart types that go far beyond standard bar charts. Reduced reporting time significantly by replacing manual Excel reports with real-time interactive dashboards used daily by leadership and cross-functional teams."
  },
  {
    id: 5,
    title: "Complex SQL Query Engineering",
    category: "SQL • POSTGRESQL • REDSHIFT",
    year: "SQL",
    description: "Designed and optimized complex SQL queries across PostgreSQL and AWS Redshift to power large-scale reporting and analytics. Built data models, tuned query performance, and created reusable views and stored procedures that cut report generation time and became the backbone of enterprise BI solutions."
  },
  {
    id: 6,
    title: "Enterprise Excel Data Cleaning & Automation",
    category: "EXCEL • VBA • POWER QUERY",
    year: "Excel",
    description: "Transformed messy inconsistent raw datasets into clean structured analysis-ready data using advanced Excel techniques including Power Query, VBA Macros, and PivotTables. Built reusable cleaning templates that standardized data processes across teams and eliminated hours of manual data preparation every week."
  }
];

export const Projects = () => {
  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 relative z-20">
      <ChartBackground color="168, 85, 247" />
      <div className="max-w-7xl mx-auto relative z-10">
        <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-16 border-b border-zinc-800 pb-8">
            Selected Work
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col justify-between border border-zinc-700 bg-zinc-900/40 backdrop-blur-xl rounded-3xl p-8 overflow-hidden cursor-default hover:border-zinc-400 transition-colors shadow-2xl h-full min-h-[480px]"
            >
               <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
               <div className="flex justify-between items-start z-10 relative mb-8">
                 <p className="text-zinc-300 font-mono text-xs md:text-sm uppercase tracking-wider font-semibold">{project.category}</p>
               </div>
               <div className="z-10 relative flex-1 flex flex-col justify-end">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight drop-shadow-sm text-white">{project.title}</h4>
                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6 flex-1">
                      {project.description}
                  </p>
                  <p className="text-zinc-200 font-mono font-bold text-sm border border-zinc-600 w-fit px-3 py-1 rounded-full bg-zinc-800">{project.year}</p>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};