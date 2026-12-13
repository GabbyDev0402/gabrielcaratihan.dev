"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import GithubIcon from "./icons/GithubIcon";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-12 lg:py-16 bg-grid-pattern">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid items-center gap-6 lg:gap-14 lg:grid-cols-[1.5fr_1fr]">
        <img src="/images/gabriel.webp" alt="Gabriel Caratihan" width={880} height={880}
          fetchPriority="high"
          className="lg:order-last justify-self-center w-32 rounded-full lg:w-full lg:max-w-[420px] lg:rounded-[2rem] ring-4 ring-white shadow-xl shadow-indigo-900/15" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-5"
        >
          <p className="text-xs font-bold tracking-widest uppercase text-indigo-700">
            Gabriel Caratihan &middot; Freelance web developer
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] text-balance">
            Custom web portals for{" "}
            <span className="text-indigo-600">schools and businesses.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl leading-relaxed text-pretty">
            As a teacher, I saw how often staff had to enter the same data twice.
            I build portals that let teams record it once and reuse it for approvals, reports and daily tasks.
          </p>

          {/* Primary & Secondary Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2 w-full sm:w-auto">
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all duration-200"
            >
              View Case Studies
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-bold text-slate-900 bg-white hover:bg-slate-50 border-2 border-indigo-600/30 hover:border-indigo-600 rounded-xl shadow-xs transition-all duration-200 group"
            >
              <Mail className="w-4 h-4 text-indigo-600 group-hover:scale-110 transition-transform" />
              Discuss a Project
            </a>
          </div>

          {/* Secondary Utility Links */}
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs text-slate-500 font-medium">
            <a
              href="/Gabriel_Caratihan_Resume.pdf"
              download="Gabriel_Caratihan_Resume.pdf"
              className="inline-flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-slate-400" />
              Download Resume (PDF)
            </a>
            <span>•</span>
            <a
              href="https://github.com/GabbyDev0402"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-indigo-600 transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5 text-slate-400" />
              GitHub Profile
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
