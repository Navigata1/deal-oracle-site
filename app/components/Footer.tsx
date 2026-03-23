"use client";

import { motion } from "framer-motion";

const sentinelModules = [
  { name: "Deal Oracle", href: "#", active: true, desc: "Due diligence & risk scoring" },
  { name: "Market Radar", href: "#", active: false, desc: "Competitive intelligence" },
  { name: "Signal Engine", href: "#", active: false, desc: "Market signal monitoring" },
  { name: "Intel Vault", href: "#", active: false, desc: "Knowledge & data repository" },
];

const footerLinks = {
  Product: ["Risk Engine", "Due Diligence Pipeline", "Comparable Analysis", "Red Flag Detection", "Integrations"],
  Company: ["Island Development Crew", "Sentinel Suite", "Privacy Policy", "Security", "Terms of Use"],
  Resources: ["API Documentation", "Integration Guides", "Data Sources", "Status Page"],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      <div className="absolute inset-0 data-grid opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top section */}
        <div className="grid lg:grid-cols-5 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 rounded-full border border-emerald-500/40" />
                <div className="absolute inset-1 rounded-full border border-emerald-500/60" />
                <div className="absolute inset-2.5 rounded-full bg-emerald-500" />
              </div>
              <div>
                <span className="text-base font-bold text-white">Deal Oracle</span>
                <div className="text-[9px] text-emerald-400/40 tracking-widest uppercase">Sentinel Suite</div>
              </div>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed mb-5 max-w-xs">
              AI-powered due diligence infrastructure. Autonomous risk scoring, 
              comparable analysis, and red flag detection — precision-engineered for 
              institutional deal teams.
            </p>

            {/* Sentinel modules */}
            <div className="space-y-2">
              <p className="text-[10px] text-slate-600 uppercase tracking-widest mb-3">🛡️ Sentinel Suite Modules</p>
              {sentinelModules.map((mod) => (
                <div key={mod.name} className="flex items-center gap-2.5">
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      mod.active ? "bg-emerald-400" : "bg-slate-700"
                    }`}
                  />
                  <a
                    href={mod.href}
                    className={`text-xs transition-colors ${
                      mod.active ? "text-emerald-400" : "text-slate-600 hover:text-slate-400"
                    }`}
                  >
                    {mod.name}
                    <span className="ml-1.5 text-slate-700">— {mod.desc}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">{category}</p>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-600 hover:text-slate-300 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} Island Development Crew LLC. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://islanddevelopmentcrew.com"
              className="text-xs text-slate-600 hover:text-emerald-400 transition-colors"
            >
              ← Island Development Crew
            </a>
            <div className="w-px h-3 bg-white/10" />
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-xs text-slate-600">System Operational</span>
            </div>
          </div>
        </div>

        {/* Fine print */}
        <p className="text-center text-[10px] text-slate-700 mt-5 max-w-2xl mx-auto">
          Deal Oracle is an intelligence tool, not financial, legal, or investment advice. 
          Analysis outputs are informational and should be reviewed by qualified professionals. 
          Island Development Crew LLC makes no guarantees regarding completeness or accuracy of third-party data sources.
        </p>
      </div>
    </footer>
  );
}
