"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Multi-Dimensional Scoring",
    description:
      "Risk calculated across 40+ weighted dimensions — financial health, legal exposure, market positioning, management quality, and structural vulnerabilities. Every score is traceable.",
    highlight: "40+ risk dimensions",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Real-Time Intelligence",
    description:
      "Continuous data ingestion from public filings, court records, market data, and proprietary signals. Analysis updates as new information surfaces — not just at point-in-time.",
    highlight: "Continuous monitoring",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Explainable AI Verdicts",
    description:
      "Every risk score comes with a full narrative breakdown. No black-box outputs — understand exactly which factors drove the assessment, with supporting evidence.",
    highlight: "Full audit trail",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
    title: "Sector-Calibrated Models",
    description:
      "Industry-specific risk models trained on sector benchmarks. What's a red flag in healthcare differs from real estate — Deal Oracle knows the difference.",
    highlight: "12 industry models",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Entity Graph Analysis",
    description:
      "Automated mapping of corporate structures, beneficial ownership, related-party networks, and hidden relationships. Visualize complexity before it becomes liability.",
    highlight: "Deep entity mapping",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Velocity Intelligence",
    description:
      "Track how a deal's risk profile changes over time. Deteriorating metrics before close are the costliest surprises — Deal Oracle surfaces them early.",
    highlight: "Temporal risk tracking",
  },
];

const riskDimensions = [
  { name: "Financial Health", score: 68, color: "#f59e0b" },
  { name: "Legal Exposure", score: 82, color: "#ef4444" },
  { name: "Market Position", score: 91, color: "#10b981" },
  { name: "Management Quality", score: 74, color: "#f59e0b" },
  { name: "Structural Risk", score: 55, color: "#ef4444" },
  { name: "ESG Compliance", score: 88, color: "#10b981" },
];

function ScoreBar({ name, score, color, delay }: { name: string; score: number; color: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-slate-400">{name}</span>
        <span className="font-medium" style={{ color }}>{score}</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${score}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default function RiskEngine() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="risk-engine" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full bg-emerald-500/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-xs text-emerald-400/60 uppercase tracking-widest mb-4">Core Technology</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            The Risk Analysis Engine
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Autonomous intelligence that evaluates every angle of a deal — financial, legal, 
            structural, and market — before your team gets to the table.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Features grid */}
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                className={`glass rounded-2xl p-5 border border-emerald-500/10 hover:border-emerald-500/25 transition-all duration-300 group ${
                  i === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 flex-shrink-0 group-hover:bg-emerald-500/20 transition-colors">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{feature.title}</h3>
                    <span className="text-[10px] text-emerald-400/60 uppercase tracking-wider">{feature.highlight}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Right: Scoring visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="sticky top-24"
          >
            <div className="glass-strong rounded-2xl p-7 border border-emerald-500/15">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">Risk Breakdown</p>
                  <p className="text-sm font-semibold text-white mt-0.5">Deal #A-2847 Analysis</p>
                </div>
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-2 border-yellow-500/30 flex items-center justify-center">
                    <div>
                      <div className="text-xl font-bold text-yellow-500 text-center stat-number">72</div>
                      <div className="text-[9px] text-slate-600 text-center">/ 100</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-7">
                {riskDimensions.map((dim, i) => (
                  <ScoreBar
                    key={dim.name}
                    name={dim.name}
                    score={dim.score}
                    color={dim.color}
                    delay={0.4 + i * 0.1}
                  />
                ))}
              </div>

              {/* Key finding */}
              <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-4">
                <div className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-2.5 h-2.5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-red-400 mb-1">Critical Finding</p>
                    <p className="text-xs text-slate-500">
                      Elevated legal exposure from 3 pending regulatory investigations in target jurisdiction.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
