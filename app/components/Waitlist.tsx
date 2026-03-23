"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Waitlist() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && role) {
      setSubmitted(true);
    }
  };

  return (
    <section id="waitlist" ref={sectionRef} className="py-28 relative overflow-hidden">
      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-emerald-500/6 blur-[100px]" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-emerald-500/20 mb-7">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-emerald-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-xs text-emerald-400/70 tracking-widest uppercase font-medium">
              Early Access — Limited Institutional Seats
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Analyze Your First Deal
          </h2>
          <p className="text-slate-400 text-lg mb-4 max-w-xl mx-auto">
            Deal Oracle is in precision-gated early access. We are onboarding institutional 
            teams who require autonomous due diligence intelligence at scale.
          </p>
          <p className="text-slate-600 text-sm mb-10">
            Part of the Sentinel Intelligence Suite — built by Island Development Crew LLC.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-strong rounded-2xl p-10 border border-emerald-500/25 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-500/15 flex items-center justify-center mx-auto mb-5">
                <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Access Request Received</h3>
              <p className="text-slate-400 text-sm max-w-sm mx-auto">
                Our team will review your request and reach out within 2 business days. 
                We will prioritize institutional teams with immediate deal flow.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="glass-strong rounded-2xl p-7 sm:p-10 border border-emerald-500/15"
            >
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-wider mb-2 block text-left">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@firm.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/40 focus:bg-white/[0.07] transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 uppercase tracking-wider mb-2 block text-left">
                    Role
                  </label>
                  <select
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/40 focus:bg-white/[0.07] transition-all appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-[#0a0a0f]">Select role...</option>
                    <option value="pe" className="bg-[#0a0a0f]">Private Equity</option>
                    <option value="vc" className="bg-[#0a0a0f]">Venture Capital</option>
                    <option value="corp-dev" className="bg-[#0a0a0f]">Corporate Development</option>
                    <option value="banking" className="bg-[#0a0a0f]">Investment Banking</option>
                    <option value="legal" className="bg-[#0a0a0f]">Legal / Compliance</option>
                    <option value="other" className="bg-[#0a0a0f]">Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="text-xs text-slate-500 uppercase tracking-wider mb-2 block text-left">
                  Organization (optional)
                </label>
                <input
                  type="text"
                  placeholder="Firm or company name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500/40 focus:bg-white/[0.07] transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-all duration-200 glow-emerald hover:scale-[1.01] text-sm tracking-wide mt-2"
              >
                Request Access to Deal Oracle
              </button>

              <p className="mt-4 text-xs text-slate-600">
                No sales process. No pricing tiers. Early access is invitation-only — 
                we evaluate fit, then onboard.
              </p>
            </form>
          )}
        </motion.div>

        {/* Suite context */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 grid sm:grid-cols-3 gap-4"
        >
          {[
            { icon: "🛡️", label: "Sentinel Suite", desc: "Deal Oracle is one module in a broader intelligence infrastructure." },
            { icon: "🏢", label: "IDC Parent", desc: "Built by Island Development Crew — a holding company building across industries." },
            { icon: "🔐", label: "Enterprise Grade", desc: "SOC 2 compliant. Data never leaves your region without explicit consent." },
          ].map((item) => (
            <div key={item.label} className="glass rounded-xl p-4 border border-white/5 text-center">
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-xs font-semibold text-white mb-1">{item.label}</p>
              <p className="text-[11px] text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
