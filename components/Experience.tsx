"use client";
import { ParticleBackground } from "./ParticleBackground";

const experiences = [
  {
    role: "BI & Data Analyst 2",
    company: "Arizona State University",
    date: "Jul 2025 – Present"
  },
  {
    role: "Data Analyst",
    company: "Motorola Mobility",
    date: "Sep 2024 – Jul 2025"
  },
  {
    role: "Data Analyst",
    company: "Zayo, Paris",
    date: "Jun 2021 – Feb 2023"
  },
  {
    role: "Data Analyst",
    company: "ICICI Bank, India",
    date: "Aug 2016 – Jun 2018"
  }
];

export const Experience = () => {
  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 justify-center relative z-20">
      <ParticleBackground color="59, 130, 246" />
      <div className="max-w-7xl mx-auto relative z-10">
        <h3 className="text-4xl md:text-6xl font-bold tracking-tighter mb-16 border-b border-zinc-800 pb-8">
            Experience
        </h3>
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-600 before:to-transparent">
          {experiences.map((exp, index) => (
            <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-zinc-600 bg-zinc-800 absolute left-0 md:left-1/2 -translate-x-1/2 z-10 text-white shrink-0 shadow-lg group-hover:bg-zinc-700 transition-colors">
                <div className="w-3 h-3 bg-white rounded-full group-hover:bg-blue-400 transition-colors" />
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-6 border border-zinc-700 bg-zinc-900/40 backdrop-blur-md rounded-2xl shadow-xl group-hover:border-zinc-500 transition-colors">
                 <h4 className="text-2xl font-bold mb-1 text-white">{exp.role}</h4>
                 <p className="text-lg text-zinc-200 font-semibold mb-3">{exp.company}</p>
                 <span className="text-sm font-mono text-zinc-300 font-bold bg-zinc-800 px-3 py-1 rounded-full border border-zinc-600">{exp.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};