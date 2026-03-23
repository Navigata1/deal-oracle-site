"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const riskMetrics = [
  { label: "RISK SCORE", value: "72", unit: "/100", color: "#f59e0b", status: "ELEVATED" },
  { label: "RED FLAGS", value: "4", unit: "DETECTED", color: "#ef4444", status: "CRITICAL" },
  { label: "COMPS ANALYZED", value: "247", unit: "DEALS", color: "#10b981", status: "COMPLETE" },
  { label: "CONFIDENCE", value: "94.2", unit: "%", color: "#10b981", status: "HIGH" },
];

const streamItems = [
  "Analyzing entity structure...",
  "Cross-referencing 247 comparable deals...",
  "Scanning litigation records...",
  "Evaluating management history...",
  "Computing debt coverage ratios...",
  "Red flag detected: Related-party transactions...",
  "Generating risk narrative...",
  "Due diligence complete → Score: 72/100",
];

function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{value}</span>;
}

function StreamText() {
  const [currentLine, setCurrentLine] = useState(0);
  const [visible, setVisible] = useState<string[]>([]);

  useEffect(() => {
    if (currentLine >= streamItems.length) return;
    const timer = setTimeout(() => {
      setVisible((prev) => [...prev, streamItems[currentLine]]);
      setCurrentLine((prev) => prev + 1);
    }, 800 + currentLine * 400);
    return () => clearTimeout(timer);
  }, [currentLine]);

  return (
    <div className="font-mono text-xs space-y-1 h-48 overflow-hidden">
      {visible.map((line, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className={`flex items-start gap-2 ${
            line.includes("Red flag") || line.includes("CRITICAL")
              ? "text-red-400"
              : line.includes("complete") || line.includes("Score")
              ? "text-emerald-400"
              : "text-slate-500"
          }`}
        >
          <span className="text-emerald-600 flex-shrink-0">›</span>
          <span>{line}</span>
        </motion.div>
      ))}
      {currentLine < streamItems.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block w-1.5 h-3 bg-emerald-400 ml-4"
        />
      )}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 data-grid overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-teal-500/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left: Copy */}
        <div>
          {/* Suite badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-emerald-500/20 mb-6"
          >
            <span className="text-xs">🛡️</span>
            <span className="text-xs text-emerald-400/70 tracking-widest uppercase font-medium">
              Sentinel Suite — Intelligence & Data Systems
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-6"
          >
            AI Due Diligence.{" "}
            <span className="gradient-text glow-text">
              Precision-Engineered.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-slate-400 leading-relaxed mb-8 max-w-lg"
          >
            Deal Oracle delivers institutional-grade risk intelligence — autonomous scoring, 
            comparable deal analysis, and red flag detection — giving decision-makers 
            clarity before every transaction.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 mb-10"
          >
            {[
              { value: 94, suffix: "%", label: "Accuracy Rate" },
              { value: 3, suffix: "s", label: "Avg. Analysis Time" },
              { value: 50, suffix: "K+", label: "Deals Indexed" },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-4 text-center">
                <div className="text-2xl font-bold text-emerald-400 stat-number">
                  <AnimatedCounter target={stat.value} />
                  {stat.suffix}
                </div>
                <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#waitlist"
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-lg transition-all duration-200 glow-emerald hover:scale-[1.02] text-sm"
            >
              Analyze Your First Deal
            </a>
            <a
              href="#pipeline"
              className="px-6 py-3 border border-emerald-500/30 text-emerald-400 hover:border-emerald-500/60 hover:bg-emerald-500/5 font-medium rounded-lg transition-all duration-200 text-sm"
            >
              See How It Works
            </a>
          </motion.div>

          {/* Powered by IDC */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-6 text-xs text-slate-600"
          >
            Precision-engineered by{" "}
            <a
              href="https://islanddevelopmentcrew.com"
              className="text-emerald-500/60 hover:text-emerald-400 transition-colors"
            >
              Island Development Crew LLC
            </a>{" "}
            — Building autonomous intelligence infrastructure.
          </motion.p>
        </div>

        {/* Right: Live analysis panel */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          {/* Main panel */}
          <div className="glass-strong rounded-2xl p-6 border border-emerald-500/20 relative overflow-hidden">
            {/* Scan line */}
            <div className="absolute inset-x-0 top-0 h-full overflow-hidden pointer-events-none opacity-20">
              <motion.div
                className="w-full h-8 bg-gradient-to-b from-transparent via-emerald-400/10 to-transparent"
                animate={{ y: ["-100%", "500%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-widest">Live Analysis</p>
                <p className="text-sm font-semibold text-white mt-0.5">Target: Acquisition #A-2847</p>
              </div>
              <div className="flex items-center gap-1.5">
                <motion.div
                  className="w-2 h-2 rounded-full bg-emerald-400"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <span className="text-xs text-emerald-400">PROCESSING</span>
              </div>
            </div>

            {/* Metrics grid */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {riskMetrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                  className="bg-white/[0.03] rounded-xl p-3 border border-white/5"
                >
                  <p className="text-[9px] text-slate-600 uppercase tracking-widest mb-1">{metric.label}</p>
                  <div className="flex items-end gap-1">
                    <span
                      className="text-xl font-bold stat-number"
                      style={{ color: metric.color }}
                    >
                      {metric.value}
                    </span>
                    <span className="text-xs text-slate-500 mb-0.5">{metric.unit}</span>
                  </div>
                  <div
                    className="mt-1.5 text-[9px] font-medium tracking-widest"
                    style={{ color: metric.color }}
                  >
                    {metric.status}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Risk bar */}
            <div className="mb-5">
              <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                <span>Risk Distribution</span>
                <span>Overall: 72/100</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "72%" }}
                  transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-yellow-500 to-red-500"
                />
              </div>
              <div className="flex justify-between text-[9px] text-slate-600 mt-1">
                <span>LOW RISK</span>
                <span>HIGH RISK</span>
              </div>
            </div>

            {/* Stream log */}
            <div className="bg-black/30 rounded-xl p-4 border border-white/5">
              <p className="text-[9px] text-slate-600 uppercase tracking-widest mb-3">Analysis Stream</p>
              <StreamText />
            </div>
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="absolute -bottom-4 -right-4 glass border border-emerald-500/30 rounded-xl px-4 py-2.5"
          >
            <p className="text-[10px] text-slate-500 uppercase tracking-wider">Powered by</p>
            <p className="text-sm font-semibold text-emerald-400">Sentinel AI Core</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
