"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const integrations = [
  { name: "Salesforce", category: "CRM", description: "Push deal insights directly into opportunity records", icon: "☁️" },
  { name: "Slack", category: "Comms", description: "Real-time alerts for critical findings and score changes", icon: "💬" },
  { name: "DocuSign", category: "Legal", description: "Trigger review workflows based on risk thresholds", icon: "✍️" },
  { name: "Bloomberg Terminal", category: "Market Data", description: "Enrich analysis with live market feeds and bond data", icon: "📊" },
  { name: "Refinitiv", category: "Data", description: "Corporate ownership, filings, and entity intelligence", icon: "🌐" },
  { name: "LexisNexis", category: "Legal Research", description: "Automated litigation and regulatory record pulls", icon: "⚖️" },
  { name: "Pitchbook", category: "Deal Data", description: "Private company financials and VC/PE transaction history", icon: "📋" },
  { name: "REST API", category: "Custom", description: "Full programmatic access via authenticated REST endpoints", icon: "🔌" },
];

const apiExample = `// Initialize Deal Oracle client
const oracle = new DealOracle({
  apiKey: process.env.DEAL_ORACLE_KEY,
  environment: 'production'
});

// Submit deal for analysis
const analysis = await oracle.analyze({
  entity: 'Meridian Healthcare Group',
  dealSize: 142_000_000,
  sector: 'healthcare',
  documents: [termSheet, financials, legalDocs]
});

// Access structured results
console.log(analysis.riskScore);        // 72
console.log(analysis.redFlags.length);  // 4
console.log(analysis.comparables[0]);   // { similarity: 0.94, ... }
console.log(analysis.report.pdf);       // Buffer`;

export default function Integrations() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="integrations" ref={sectionRef} className="py-28 relative overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[700px] h-[400px] rounded-full bg-emerald-500/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="text-xs text-emerald-400/60 uppercase tracking-widest mb-4">Infrastructure</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Integrates Everywhere
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Deal Oracle slots into your existing workflow — embedding intelligence 
            where decisions actually happen.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Integration grid */}
          <div>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {integrations.map((integration, i) => (
                <motion.div
                  key={integration.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                  className="glass rounded-xl p-4 border border-white/5 hover:border-emerald-500/15 transition-all duration-200 group"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl">{integration.icon}</span>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-sm font-semibold text-white">{integration.name}</p>
                        <span className="text-[9px] text-slate-600 bg-white/5 px-1.5 py-0.5 rounded">
                          {integration.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{integration.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="glass rounded-xl p-4 border border-emerald-500/15 text-center"
            >
              <p className="text-xs text-slate-500">
                Enterprise SSO, SOC 2 Type II, and custom data residency available.
                <span className="text-emerald-400 ml-1">Contact our infrastructure team →</span>
              </p>
            </motion.div>
          </div>

          {/* Right: API code block */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="glass-strong rounded-2xl border border-emerald-500/15 overflow-hidden">
              {/* Code header */}
              <div className="px-5 py-3 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/40" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/40" />
                </div>
                <span className="text-xs text-slate-600 font-mono">deal-oracle.ts</span>
                <span className="text-xs text-emerald-400/50">TypeScript</span>
              </div>

              {/* Code */}
              <div className="p-5 overflow-x-auto">
                <pre className="text-xs font-mono leading-relaxed text-slate-400">
                  {apiExample.split("\n").map((line, i) => {
                    // Simple syntax highlighting
                    let colored = line
                      .replace(/(\/\/.*)/g, '<span class="text-slate-600">$1</span>')
                      .replace(/('.*?'|".*?")/g, '<span class="text-emerald-400">$1</span>')
                      .replace(/\b(const|await|import|new|process|console|return)\b/g, '<span class="text-teal-400">$1</span>')
                      .replace(/\b(from|env)\b/g, '<span class="text-blue-400">$1</span>')
                      .replace(/(\d+)/g, '<span class="text-orange-400">$1</span>');
                    return (
                      <div
                        key={i}
                        dangerouslySetInnerHTML={{ __html: colored }}
                        className="min-h-[1.25rem]"
                      />
                    );
                  })}
                </pre>
              </div>
            </div>

            {/* API capabilities */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { label: "REST API", desc: "Full CRUD access" },
                { label: "Webhooks", desc: "Real-time events" },
                { label: "GraphQL", desc: "Flexible queries" },
                { label: "SDKs", desc: "JS, Python, Go" },
              ].map((cap) => (
                <div key={cap.label} className="glass rounded-xl p-3 border border-white/5 text-center">
                  <p className="text-sm font-semibold text-emerald-400">{cap.label}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{cap.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
