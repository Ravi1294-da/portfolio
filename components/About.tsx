"use client";
import { GeometricBackground } from "./GeometricBackground";

export const About = () => {
  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 relative z-20">
      <GeometricBackground />
      <div className="max-w-4xl mx-auto border border-zinc-800 bg-zinc-900/30 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl relative z-10">
        <h3 className="text-3xl md:text-5xl font-bold tracking-tighter mb-8 text-zinc-100">
            About Me
        </h3>
        <p className="text-lg md:text-2xl text-zinc-400 leading-relaxed">
          5+ years turning raw data into decisions. I design end-to-end BI solutions, build dashboards that teams rely on every single day, and write automations that eliminate hours of manual work. 
          <br/><br/>
          Currently at Arizona State University where my Tableau dashboards are used daily across departments and my Python automations run quietly in the background — saving time, reducing errors, and keeping leadership informed without anyone lifting a finger.
        </p>
      </div>
    </section>
  );
};