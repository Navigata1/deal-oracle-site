"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Risk Engine", href: "#risk-engine" },
  { label: "Pipeline", href: "#pipeline" },
  { label: "Comparables", href: "#comparables" },
  { label: "Red Flags", href: "#red-flags" },
  { label: "Integrations", href: "#integrations" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-emerald-900/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left: IDC Back Link + Logo */}
        <div className="flex items-center gap-6">
          <a
            href="https://islanddevelopmentcrew.com"
            className="flex items-center gap-1.5 text-xs text-emerald-400/60 hover:text-emerald-400 transition-colors group"
          >
            <svg
              className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Island Development Crew
          </a>

          <div className="flex items-center gap-2">
            {/* Logo mark */}
            <div className="relative w-7 h-7">
              <div className="absolute inset-0 rounded-full border border-emerald-500/40" />
              <div className="absolute inset-1 rounded-full border border-emerald-500/60" />
              <div className="absolute inset-2.5 rounded-full bg-emerald-500" />
            </div>
            <div>
              <span className="text-sm font-bold text-white tracking-tight">Deal Oracle</span>
              <div className="flex items-center gap-1">
                <span className="text-[9px] text-emerald-400/50 tracking-widest uppercase">Sentinel</span>
                <span className="text-[9px] text-emerald-400/30">🛡️</span>
              </div>
            </div>
          </div>
        </div>

        {/* Center: Nav Links (desktop) */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-400 hover:text-emerald-400 transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-emerald-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Right: CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#waitlist"
            className="px-4 py-2 text-sm font-medium text-emerald-400 border border-emerald-500/30 rounded-lg hover:border-emerald-500/60 hover:bg-emerald-500/5 transition-all duration-200"
          >
            Request Access
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-slate-400 hover:text-emerald-400 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-emerald-900/20 mt-2"
          >
            <div className="px-4 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#waitlist"
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-4 py-2 text-sm font-medium text-center text-emerald-400 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/5 transition-all"
              >
                Request Access
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
