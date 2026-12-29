"use client";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

const awards = [
  {
    title: "SUN Award (Serving University Needs)",
    meta: "Arizona State University \u00b7 October 2026",
    description:
      "Recognized for Exemplary Service, Demonstrating Leadership, and Superior Support through contributions to the CISA AI Upskilling Program and development of a college-wide dashboard.",
  },
  {
    title: "SUN Award (Serving University Needs)",
    meta: "Arizona State University \u00b7 September 2025",
    description:
      "Recognized for Exemplary Service and Supporting Student Success through the extraction and delivery of Salesforce student data for CISA Marketing and Communications.",
  },
];

export const Certifications = () => {
  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 relative z-20">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-mono tracking-[4px] text-zinc-400 uppercase">04 / Certifications &amp; Awards</span>
          <div className="flex-1 h-px bg-zinc-800" />
        </div>
        <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-12 leading-none">
          Certifications<br />
          <span style={{ color: "#FFC627" }}>&amp; Awards</span>
        </h3>

        {/* AWS cert strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-yellow-400/20 bg-yellow-400/5 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full border border-yellow-400/40 flex items-center justify-center text-yellow-400 font-black text-lg" aria-hidden="true">
              ★
            </div>
            <div>
              <p className="text-white font-bold text-lg">AWS Certified Data Engineer Associate</p>
              <p className="text-zinc-400 font-mono text-xs">Amazon Web Services · May 2025</p>
            </div>
          </div>
          <span className="px-4 py-1.5 border border-yellow-400/40 text-yellow-400 font-mono text-xs rounded-full">
            VERIFIED CERT
          </span>
        </motion.div>

        {awards.map((a, i) => (
          <motion.div
            key={a.meta}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i + 1) * 0.1 }}
            className="mt-4 border border-yellow-400/20 bg-yellow-400/5 rounded-2xl p-6 flex items-start gap-4"
          >
            <div className="w-10 h-10 shrink-0 rounded-full border border-yellow-400/40 flex items-center justify-center text-yellow-400" aria-hidden="true">
              <Award size={18} />
            </div>
            <div>
              <p className="text-white font-bold text-lg">{a.title}</p>
              <p className="text-zinc-400 font-mono text-xs mb-2">{a.meta}</p>
              <p className="text-zinc-300 text-sm leading-relaxed">{a.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
