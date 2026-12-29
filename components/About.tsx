"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GeometricBackground } from "./GeometricBackground";
import { useBrowserYearMonth } from "@/lib/browser";
import { monthsWorked } from "@/lib/tenure";
import { experiences } from "./Experience";

// Years Experience = time actually worked across the roles listed in Experience
// (gaps between jobs are not counted), calculated in the visitor's browser.
const YEARS_FALLBACK = 6; // shown in the page HTML until the browser value is ready

const stats = [
  { value: YEARS_FALLBACK, suffix: "+", label: "Years Experience", sub: "Across BI & Analytics", isYears: true },
  { value: 4, suffix: "", label: "Industries", sub: "Finance · Telecom · Tech · Education", isYears: false },
  { value: 50, suffix: "+", label: "Dashboards Built", sub: "Used daily by leadership", isYears: false },
  { value: 100, suffix: "%", label: "Reports Automated", sub: "Zero manual effort remaining", isYears: false },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  // The real final value is always rendered (so it is in the page HTML, even without JavaScript).
  // `shown` is null until the count-up starts; the animation is only a visual effect on top.
  const [shown, setShown] = useState<number | null>(null);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px 100px 0px" });

  useEffect(() => {
    if (!inView) return;
    // Time-based so it runs smoothly even if the browser is busy loading other things.
    const duration = 2000;
    const startTime = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setShown(progress < 1 ? Math.round(progress * target) : null);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return <span ref={ref}>{shown ?? target}{suffix}</span>;
}

export const About = () => {
  const now = useBrowserYearMonth();
  const years = now === null ? YEARS_FALLBACK : Math.floor(monthsWorked(experiences, now) / 12);

  return (
    <section className="bg-[#121212] text-white py-24 px-8 md:px-24 relative z-20">
      <GeometricBackground />
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section label */}
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-mono tracking-[4px] text-zinc-400 uppercase">01 / About</span>
          <div className="flex-1 h-px bg-zinc-800" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: headline + bio */}
          <div>
            <h3 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-none">
              I turn messy data<br />
              <span style={{ color: "#FFC627" }}>into clarity.</span>
            </h3>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Business and data analyst with 6+ years of experience in business intelligence, application automation,
              and process improvement across higher education, healthcare, banking, and telecom. I currently support
              admissions and enrollment analytics at Arizona State University, where I meet with staff to find manual,
              time-consuming processes, write specifications, and build Python tools, Alteryx workflows, and dashboards
              that reduce recurring tasks from hours to minutes. I work daily with complex SQL, Python, Alteryx, Tableau,
              and Power BI, and I am an AWS Certified Data Engineer – Associate.
            </p>

            {/* Divider quote */}
            <div className="mt-10 pl-5 border-l-2 border-yellow-400/60">
              <p className="text-zinc-300 text-lg italic font-medium">
                &ldquo;If I have to do it twice, I automate it.&rdquo;
              </p>
            </div>
          </div>

          {/* Right: KPI stat cards */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative border border-zinc-800 bg-zinc-900/60 backdrop-blur-md rounded-2xl p-6 overflow-hidden group hover:border-zinc-600 transition-colors"
              >
                {/* Subtle corner accent */}
                <div
                  className="absolute top-0 right-0 w-16 h-16 opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{
                    background: "radial-gradient(circle at top right, #FFC627, transparent 70%)",
                  }}
                />
                <div
                  className="text-4xl md:text-5xl font-black tracking-tighter mb-1"
                  style={{ color: "#FFC627" }}
                >
                  <CountUp target={stat.isYears ? years : stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white font-bold text-base mb-1">{stat.label}</div>
                <div className="text-zinc-400 font-mono text-xs">{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom: tool logos as a trust strip */}
        <div className="mt-16 pt-8 border-t border-zinc-800">
          <p className="text-zinc-400 font-mono text-xs tracking-widest uppercase mb-6">Core Stack</p>
          <div className="flex flex-wrap gap-3">
            {["Tableau", "Python", "SQL", "Alteryx", "AWS Redshift", "Power BI", "Selenium", "DBT"].map((tool) => (
              <span
                key={tool}
                className="px-4 py-1.5 border border-zinc-700 rounded-full text-sm text-zinc-400 font-mono hover:border-yellow-400/50 hover:text-yellow-400 transition-colors cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};