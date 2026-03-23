"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const flagCategories = [
  {
    id: "financial",
    label: "Financial",
    icon: "💰",
    color: "#f59e0b",
    flags: [
      {
        severity: "CRITICAL",
        title: "Revenue Recognition Anomalies",
        detail:
          "Aggressive revenue recognition practices inconsistent with industry peers. Q3 2023 pattern suggests channel stuffing.",
        confidence: 89,
      },
      {
        severity: "HIGH",
        title: "Unusual Accounts Receivable Growth",
        detail:
          "AR grew 340% while revenue grew 12%. Days Sales Outstanding exceeds peer median by 47 days.",
        confidence: 94,
      },
      {
        severity: "MEDIUM",
        title: "Inventory Valuation Method Change",
        detail:
          "Switched from FIFO to weighted average in FY2022. Timing correlates with margin pressure period.",
        confidence: 76,
      },
    ],
  },
  {
    id: "legal",
    label: "Legal",
    icon: "⚖️",
    color: "#ef4444",
    flags: [
      {
        severity: "CRITICAL",
        title: "Active Regulatory Investigation",
        detail:
          "DOJ antitrust investigation opened Q1 2024. Scope includes pricing practices in core markets.",
        confidence: 97,
      },
      {
        severity: "HIGH",
        title: "IP Ownership Disputes",
        detail:
          "3 pending patents with contested ownership. Two former founders claim co-invention rights.",
        confidence: 88,
      },
    ],
  },
  {
    id: "structural",
    label: "Structural",
    icon: "🏗️",
    color: "#8b5cf6",
    flags: [
      {
        severity: "HIGH",
        title: "Related-Party Transactions",
        detail:
          "CEO's family trust is landlord for 4 of 7 facilities. Lease rates are 22% above market.",
        confidence: 92,
      },
      {
        severity: "MEDIUM",
        title: "Key Person Concentration",
        detail:
          "CTO possesses critical undocumented system knowledge. No documented succession or knowledge transfer plan.",
        confidence: 81,
      },
    ],
  },
  {
    id: "market",
    label: "Market",
    icon: "📡",
    color: "#06b6d4",
    flags: [
      {
        severity: "MEDIUM",
        title: "Customer Concentration Risk",
        detail:
          "Top 3 customers represent 67% of revenue. Primary customer contract expires in 14 months.",
        confidence: 98,
      },
    ],
  },
];

const severityConfig = {
  CRITICAL: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", dot: "bg-red-400" },
  HIGH: { bg: "bg-orange-500/10", border: "border-orange-500/30", text: "text-orange-400", dot: "bg-orange-400" },
  MEDIUM: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400", dot: "bg-yellow-400" },
};

export default function RedFlags() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("financial");

  const active = flagCategories.find((c) => c.id === activeCategory)!;

  return (
    <section id="red-flags" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-red-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-xs text-emerald-400/60 uppercase tracking-widest mb-4">Anomaly Detection</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Red Flag Detection
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Industry-leading pattern recognition trained on decades of deal outcomes. 
            Surface what your team might miss — before it costs you.
          </p>
        </motion.div>

        {/* Detection stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
        >
          {[
            { value: "500+", label: "Flag Patterns", color: "#10b981" },
            { value: "97%", label: "Detection Rate", color: "#10b981" },
            { value: "< 2%", label: "False Positive Rate", color: "#10b981" },
            { value: "4", label: "Dimensions Covered", color: "#10b981" },
          ].map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5 text-center border border-emerald-500/10">
              <div className="text-2xl font-bold stat-number" style={{ color: s.color }}>
                {s.value}
              </div>
              <div className="text-xs text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Category selector */}
          <div className="lg:col-span-1 space-y-3">
            {flagCategories.map((cat, i) => (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                onClick={() => setActiveCategory(cat.id)}
                className={`w-full text-left glass rounded-2xl p-4 border transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "border-emerald-500/30 bg-emerald-500/5"
                    : "border-white/5 hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{cat.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-white">{cat.label} Flags</p>
                    <p className="text-xs text-slate-500">
                      {cat.flags.length} flag{cat.flags.length > 1 ? "s" : ""} detected
                    </p>
                  </div>
                  <div className="ml-auto">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{
                        color: cat.color,
                        backgroundColor: `${cat.color}15`,
                      }}
                    >
                      {cat.flags.filter((f) => f.severity === "CRITICAL").length > 0 ? "CRITICAL" : "HIGH"}
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}

            {/* Pattern coverage */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="glass-strong rounded-2xl p-4 border border-emerald-500/15 mt-4"
            >
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Pattern Coverage</p>
              {[
                { label: "Accounting fraud", pct: 94 },
                { label: "Legal exposure", pct: 97 },
                { label: "Governance risks", pct: 91 },
                { label: "Market signals", pct: 88 },
              ].map((p) => (
                <div key={p.label} className="mb-2">
                  <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                    <span>{p.label}</span>
                    <span>{p.pct}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500/50 rounded-full"
                      style={{ width: `${p.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Flag detail panel */}
          <div className="lg:col-span-2">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-lg">{active.icon}</span>
                <h3 className="text-base font-semibold text-white">
                  {active.label} Red Flags
                </h3>
                <span className="ml-auto text-xs text-slate-500">
                  {active.flags.length} finding{active.flags.length > 1 ? "s" : ""}
                </span>
              </div>

              {active.flags.map((flag, i) => {
                const config = severityConfig[flag.severity as keyof typeof severityConfig];
                return (
                  <motion.div
                    key={flag.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                    className={`rounded-2xl p-5 border ${config.bg} ${config.border}`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex items-center gap-1.5 flex-shrink-0 mt-0.5">
                        <motion.div
                          className={`w-2 h-2 rounded-full ${config.dot}`}
                          animate={{ opacity: [1, 0.4, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${config.text}`}>
                          {flag.severity}
                        </span>
                      </div>
                    </div>

                    <h4 className="text-sm font-semibold text-white mb-2">{flag.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">{flag.detail}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-600">Confidence:</span>
                        <div className="flex items-center gap-1.5">
                          <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${flag.confidence}%`,
                                backgroundColor: active.color,
                                opacity: 0.7,
                              }}
                            />
                          </div>
                          <span className={`text-xs font-medium ${config.text}`}>{flag.confidence}%</span>
                        </div>
                      </div>
                      <button className="text-xs text-slate-500 hover:text-white transition-colors">
                        View evidence →
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
