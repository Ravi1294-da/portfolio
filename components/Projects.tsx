"use client";

import { motion } from "framer-motion";

const projects = [
  { 
    id: 1, 
    title: "Executive Reporting Dashboard", 
    category: "Tableau • Alteryx • Python", 
    year: "ASU",
    description: "Built a fully automated Alteryx + Python pipeline at ASU that pulls live enrollment data, generates a branded 3-page PDF report comparing CISA vs All Other ASU veteran students across gender, age, geography, and academic profile, downloads the Tableau dashboard, and delivers everything automatically to stakeholders via Gmail OAuth — zero manual effort required."
  },
  { 
    id: 2, 
    title: "Automated Stakeholder Communication System", 
    category: "Python • Excel/GUI", 
    year: "Automation",
    description: "Designed and built a desktop application with a custom GUI where a non-technical stakeholder simply browses to an Excel file and clicks one button — the system then sends personalized pay emails to every faculty member and delivers color-coded Excel summary reports to each supervisor automatically via Outlook."
  },
  { 
    id: 3, 
    title: "Web Scraping & Data Automation Bot", 
    category: "Python • Selenium", 
    year: "Pipeline",
    description: "Built a Selenium bot that logs into ASU's analytics portal, handles MFA authentication, navigates report filters, downloads the Master List, cleans and transforms the data, and uploads it directly to Google Drive — completely hands-free and running on schedule."
  },
];

export const Projects = () => {
  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 relative z-20">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-16 border-b border-zinc-800 pb-8">
            Selected Work
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col justify-between border border-zinc-800 bg-zinc-900/40 backdrop-blur-xl rounded-3xl p-8 overflow-hidden cursor-pointer hover:border-zinc-500 transition-colors shadow-2xl h-full min-h-[480px]"
            >
               <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
               <div className="flex justify-between items-start z-10 relative mb-8">
                 <p className="text-zinc-400 font-mono text-xs md:text-sm uppercase tracking-wider">{project.category}</p>

               </div>
               <div className="z-10 relative flex-1 flex flex-col justify-end">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight drop-shadow-sm">{project.title}</h4>
                  <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-6 flex-1">
                      {project.description}
                  </p>
                  <p className="text-zinc-500 font-mono text-sm border border-zinc-800 w-fit px-3 py-1 rounded-full bg-zinc-900/80">{project.year}</p>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
