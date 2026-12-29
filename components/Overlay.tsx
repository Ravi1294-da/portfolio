"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const Overlay = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const opacity1 = useTransform(scrollYProgress, [0, 0.05, 0.30, 0.38], [1, 1, 0, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.30], [0, -50]);

  const opacity2 = useTransform(scrollYProgress, [0.30, 0.40, 0.62, 0.70], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.30, 0.62], [40, -40]);

  const opacity3 = useTransform(scrollYProgress, [0.65, 0.75, 0.92, 1.0], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.65, 0.92], [40, -30]);

  const textShadow = "2px 2px 8px rgba(0,0,0,1), 0 0 30px rgba(0,0,0,1)";

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-10 pointer-events-none h-full w-full"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center p-8 overflow-hidden">

        {/* Phase 1: Name + title */}
        <motion.div
          style={{ opacity: opacity1, y: y1 }}
          className="absolute text-center flex flex-col items-center justify-center w-full"
        >
          <h1 style={{
            color: "#FFFFFF",
            fontSize: "clamp(48px, 10vw, 96px)",
            fontWeight: 900,
            letterSpacing: "-2px",
            textShadow,
            margin: 0,
            lineHeight: 1.1,
          }}>
            Ravi Teja
          </h1>
          <p style={{
            color: "#FFC627",
            fontSize: "clamp(18px, 3vw, 32px)",
            fontWeight: 700,
            textShadow,
            marginTop: "12px",
          }}>
            Data Analyst | Business Intelligence Analyst
          </p>
        </motion.div>

        {/* Phase 2: Impact statement */}
        <motion.div
          style={{ opacity: opacity2, y: y2 }}
          className="absolute flex flex-col justify-center w-full h-full max-w-7xl mx-auto"
        >
          <div style={{ paddingLeft: "clamp(24px, 6vw, 96px)" }}>
            <h2 style={{
              color: "#FFFFFF",
              fontSize: "clamp(24px, 4vw, 52px)",
              fontWeight: 800,
              textShadow,
              lineHeight: 1.3,
              maxWidth: "700px",
              margin: 0,
            }}>
              6+ years. 4 industries.<br />
              Countless dashboards,<br />
              pipelines, and automations.<br />
              <span style={{ color: "#FFC627", textShadow }}>
                Zero manual reports still standing.
              </span>
            </h2>
          </div>
        </motion.div>

        {/* Phase 3: Tagline */}
        <motion.div
          style={{ opacity: opacity3, y: y3 }}
          className="absolute flex flex-col items-end justify-center w-full h-full max-w-7xl mx-auto"
        >
          <div style={{ paddingRight: "clamp(24px, 6vw, 96px)" }}>
            <h2 style={{
              color: "#FFFFFF",
              fontSize: "clamp(26px, 4.4vw, 56px)",
              fontWeight: 800,
              textShadow,
              lineHeight: 1.2,
              maxWidth: "760px",
              textAlign: "right",
              margin: 0,
            }}>
              I build dashboards and automation tools that cut manual work{" "}
              <span style={{ color: "#FFC627", textShadow }}>
                from hours to minutes.
              </span>
            </h2>
            <p style={{
              color: "#E4E4E7",
              fontSize: "clamp(16px, 1.8vw, 24px)",
              fontWeight: 500,
              textShadow,
              lineHeight: 1.4,
              maxWidth: "620px",
              marginLeft: "auto",
              marginTop: "20px",
              textAlign: "right",
            }}>
              I turn messy institutional data into validated dashboards and tools people actually use.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
};