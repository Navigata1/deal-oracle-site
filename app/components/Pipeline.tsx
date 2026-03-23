"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stages = [
  {
    number: "01",
    title: "Deal Ingestion",
    description:
      "Submit any deal via API, document upload, or structured form. Deal Oracle immediately begins entity extraction, document parsing, and initial classification.",
    tags: ["API / Upload", "OCR Extraction", "Entity Recognition"],
    duration: "< 5 seconds",
    status: "COMPLETE",
    color: "#10b981",
  },
  {
    number: "02",
    title: "Data Aggregation",
    description:
      "Autonomous agents pull from 200+ data sources — SEC filings, court databases, corporate registries, market data feeds, and proprietary intelligence networks.",
    tags: ["200+ Sources", "Real-time Feeds", "Cross-jurisdiction"],
    duration: "30–90 seconds",
    status: "PROCESSING",
    color: "#14b8a6",
  },
  {
    number: "03",
    title: "Risk Scoring",
    description:
      "Multi-model ensemble computes weighted risk scores across all dimensions. Sector-specific benchmarks calibrate output to industry norms.",
    tags: ["40+ Dimensions", "Industry Benchmarks", "Ensemble Models"],
    duration: "15–45 seconds",
    status: "PROCESSING",
    color: "#06b6d4",
  },
  {
    number: "04",
    title: "Comparable Analysis",
    description:
      "Vector search across 50,000+ indexed transactions surfaces the most relevant comparables. Valuation adjustments and outlier detection applied automatically.",
    tags: ["50K+ Deal Index", "Vector Similarity", "Valuation Adj."],
    duration: "20 seconds",
    status: "PROCESSING",
    color: "#3b82f6",
  },
  {
    number: "05",
    title: "Red Flag Detection",
    description:
      "Pattern-matching across known fraud vectors, litigation signals, ownership anomalies, and financial discrepancies. Every flag ranked by severity and credibility.",
    tags: ["Fraud Patterns", "Litigation Signals", "Severity Ranking"],
    duration: "10–20 seconds",
    status: "PROCESSING",
    color: "#8b5cf6",
  },
  {
    number: "06",
    title: "Report Generation",
    description:
      "Full due diligence report with executive summary, detailed findings, risk narrative, recommended actions, and supporting evidence. Exportable in PDF, JSON, or API.",
    tags: ["Executive Summary", "PDF / JSON Export", "API Delivery"],
    duration: "< 3 seconds",
    status: "READY",
    color: "#10b981",
  },
];

export default function Pipeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="pipeline" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-teal-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-xs text-emerald-400/60 uppercase tracking-widest mb-4">End-to-End Automation</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Due Diligence Pipeline
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            From deal submission to full report — a precision-engineered pipeline that runs 
            autonomously in minutes, not weeks.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 glass px-4 py-2 rounded-full border border-emerald-500/20">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-emerald-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-xs text-emerald-400">Total analysis time: 2–4 minutes</span>
          </div>
        </motion.div>

        {/* Pipeline stages */}
        <div className="relative">
          {/* Vertical line connector */}
          <div className="absolute left-8 sm:left-10 top-8 bottom-8 w-px bg-gradient-to-b from-emerald-500/40 via-blue-500/20 to-purple-500/10 hidden sm:block" />

          <div className="space-y-5">
            {stages.map((stage, i) => (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
                className="relative pl-0 sm:pl-24"
              >
                {/* Stage number bubble */}
                <div
                  className="hidden sm:flex absolute left-0 top-6 w-16 h-16 rounded-2xl items-center justify-center border text-sm font-bold"
                  style={{
                    borderColor: `${stage.color}30`,
                    backgroundColor: `${stage.color}08`,
                    color: stage.color,
                  }}
                >
                  {stage.number}
                </div>

                {/* Card */}
                <div className="glass rounded-2xl p-5 sm:p-6 border border-white/5 hover:border-emerald-500/15 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className="sm:hidden flex items-center gap-3 mb-1">
                      <span
                        className="text-sm font-bold"
                        style={{ color: stage.color }}
                      >
                        {stage.number}
                      </span>
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-base font-semibold text-white">{stage.title}</h3>
                        <span
                          className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full border"
                          style={{
                            color: stage.color,
                            borderColor: `${stage.color}40`,
                            backgroundColor: `${stage.color}08`,
                          }}
                        >
                          {stage.status}
                        </span>
                      </div>
                      <p className="text-sm text-slate-500 leading-relaxed mb-3">{stage.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {stage.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] px-2 py-1 rounded-md bg-white/[0.03] text-slate-500 border border-white/5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex-shrink-0 text-right">
                      <p className="text-[9px] text-slate-600 uppercase tracking-wider mb-1">Duration</p>
                      <p className="text-sm font-medium" style={{ color: stage.color }}>
                        {stage.duration}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 glass-strong rounded-2xl p-6 border border-emerald-500/15 text-center"
        >
          <p className="text-sm text-slate-400">
            What traditionally takes{" "}
            <span className="text-white font-medium">2–4 weeks</span> and a team of analysts,{" "}
            Deal Oracle delivers in{" "}
            <span className="text-emerald-400 font-medium">under 5 minutes</span> — 
            with institutional-grade depth.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
