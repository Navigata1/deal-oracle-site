"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const comparables = [
  {
    id: "TXN-2024-0891",
    name: "Meridian Healthcare Group",
    sector: "Healthcare",
    dealSize: "$142M",
    ebitdaMultiple: "8.2x",
    riskScore: 68,
    similarity: 94,
    outcome: "CLOSED",
    adjustments: ["+12% for scale", "-8% regulatory"],
  },
  {
    id: "TXN-2023-2241",
    name: "Atlas Medical Partners",
    sector: "Healthcare",
    dealSize: "$118M",
    ebitdaMultiple: "7.6x",
    riskScore: 71,
    similarity: 91,
    outcome: "CLOSED",
    adjustments: ["+5% market premium", "-3% geography"],
  },
  {
    id: "TXN-2024-0334",
    name: "Northgate Health Systems",
    sector: "Healthcare",
    dealSize: "$165M",
    ebitdaMultiple: "9.1x",
    riskScore: 58,
    similarity: 87,
    outcome: "CLOSED",
    adjustments: ["+15% brand value", "-6% integration risk"],
  },
  {
    id: "TXN-2022-1782",
    name: "Summit Care Network",
    sector: "Healthcare",
    dealSize: "$93M",
    ebitdaMultiple: "6.9x",
    riskScore: 84,
    similarity: 82,
    outcome: "RENEGOTIATED",
    adjustments: ["-15% risk premium", "+4% recurring rev."],
  },
];

const highlights = [
  {
    title: "Valuation Benchmarking",
    description: "Compare your deal against historical transactions with automatic EBITDA multiple, revenue multiple, and price-per-unit normalization.",
    icon: "📊",
  },
  {
    title: "Vector Similarity Search",
    description: "50,000+ indexed deals searched by sector, size, geography, business model, and 30+ structural attributes simultaneously.",
    icon: "🔍",
  },
  {
    title: "Adjustment Intelligence",
    description: "Automated premium and discount adjustments based on deal-specific factors — scale, market position, integration complexity, and risk profile.",
    icon: "⚖️",
  },
  {
    title: "Outcome Tracking",
    description: "Historical outcome data enriches comparable quality. Know which deals closed, renegotiated, or fell through — and why.",
    icon: "📈",
  },
];

export default function Comparables() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="comparables" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-[600px] h-[400px] rounded-full bg-blue-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-xs text-emerald-400/60 uppercase tracking-widest mb-4">Market Intelligence</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Comparable Analysis
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Benchmark every deal against thousands of historical transactions. 
            Surface the right comparables — not just similar ones.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: Highlights */}
          <div className="lg:col-span-2 space-y-5">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="glass rounded-2xl p-5 border border-emerald-500/10 hover:border-emerald-500/20 transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xl">{h.icon}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-white mb-1.5">{h.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">{h.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* DB stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="glass-strong rounded-2xl p-5 border border-emerald-500/15 mt-5"
            >
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">Database Stats</p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "50K+", label: "Indexed Deals" },
                  { value: "12", label: "Industries" },
                  { value: "40+", label: "Countries" },
                  { value: "2009", label: "Data from" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-xl font-bold text-emerald-400 stat-number">{s.value}</div>
                    <div className="text-[10px] text-slate-600 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Comparables table */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="glass-strong rounded-2xl border border-emerald-500/15 overflow-hidden"
            >
              {/* Table header */}
              <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest">Comparable Transactions</p>
                  <p className="text-sm font-semibold text-white mt-0.5">Deal #A-2847 — Healthcare Sector</p>
                </div>
                <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-md">
                  Top 4 of 247
                </span>
              </div>

              {/* Rows */}
              <div className="divide-y divide-white/5">
                {comparables.map((comp, i) => (
                  <motion.div
                    key={comp.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                    className="px-5 py-4 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-medium text-white truncate">{comp.name}</p>
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider flex-shrink-0 ${
                              comp.outcome === "CLOSED"
                                ? "bg-emerald-500/10 text-emerald-400"
                                : "bg-yellow-500/10 text-yellow-400"
                            }`}
                          >
                            {comp.outcome}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-600 mb-2">
                          {comp.id} · {comp.sector}
                        </p>

                        <div className="flex flex-wrap gap-1">
                          {comp.adjustments.map((adj) => (
                            <span
                              key={adj}
                              className={`text-[9px] px-1.5 py-0.5 rounded border ${
                                adj.startsWith("+")
                                  ? "border-emerald-500/20 text-emerald-400/60"
                                  : "border-red-500/20 text-red-400/60"
                              }`}
                            >
                              {adj}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex-shrink-0 text-right space-y-1">
                        <div>
                          <p className="text-xs text-slate-600">Deal Size</p>
                          <p className="text-sm font-semibold text-white">{comp.dealSize}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-600">EBITDA</p>
                          <p className="text-sm font-medium text-emerald-400">{comp.ebitdaMultiple}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-slate-600">Similarity</p>
                          <p className="text-xs font-medium text-teal-400">{comp.similarity}%</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <div className="px-5 py-3 border-t border-white/5 bg-white/[0.01] flex items-center justify-between">
                <span className="text-xs text-slate-600">Implied valuation range: $128M – $156M</span>
                <span className="text-xs text-emerald-400">View all 247 →</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
