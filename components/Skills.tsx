"use client";

import { motion } from "framer-motion";
import { HexagonBackground } from "./HexagonBackground";

const STACK = [
  "Tableau", "Power BI", "Alteryx", "Python", "SQL", "PostgreSQL", 
  "AWS Redshift", "Snowflake", "Azure Synapse", "SSIS", "DBT", 
  "Amazon Athena", "Excel (VBA, Macros)", "Git", "AWS Certified", 
  "Selenium", "Gmail OAuth", "Tableau REST API", "Google Apps Script"
];

export const Skills = () => {
  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 relative z-20">
      <HexagonBackground color="251, 191, 36" />
      <div className="max-w-7xl mx-auto relative z-10">
        <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-16 border-b border-zinc-800 pb-8 text-right">
            Technical Arsenal
        </h3>
        
        <div className="flex flex-wrap gap-4 md:gap-6 justify-end">
          {STACK.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ scale: 1.05 }}
              className="px-6 py-3 border border-zinc-800 bg-zinc-900/50 backdrop-blur-md rounded-full text-base md:text-lg text-zinc-300 shadow-md cursor-default hover:border-zinc-500 hover:text-white transition-colors"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
