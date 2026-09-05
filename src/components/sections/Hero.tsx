import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Download,
  Terminal,
  Cpu,
  Database,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/SocialIcons';

export const Hero: React.FC = () => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({
      x: -y * 0.04,
      y: x * 0.04,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.cvPath;
    link.download = 'Muhammad_Moosa_Raza_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <motion.div
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-950/80 border border-sky-500/30 text-sky-300 text-xs font-mono tracking-wider shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>AI DEVELOPER & BACKEND ENGINEER</span>
              <span className="text-sky-600">•</span>
              <span className="text-slate-400">LAHORE, PAKISTAN</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.08]">
                MUHAMMAD <br />
                <span className="text-gradient-cyan">MOOSA RAZA</span>
              </h1>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-mono text-xs sm:text-sm text-cyan-300 font-semibold">
                <span className="px-3 py-1 rounded-lg bg-sky-950/60 border border-sky-500/30">
                  AI Developer
                </span>
                <span className="text-slate-600">•</span>
                <span className="px-3 py-1 rounded-lg bg-sky-950/60 border border-sky-500/30">
                  Backend Engineer
                </span>
                <span className="text-slate-600">•</span>
                <span className="px-3 py-1 rounded-lg bg-sky-950/60 border border-sky-500/30">
                  AI/ML
                </span>
              </div>
            </div>

            <p className="text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed font-light">
              "{PERSONAL_INFO.tagline}"
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl font-mono text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:brightness-110 shadow-[0_0_30px_rgba(6,182,212,0.35)] transition-all cursor-pointer group"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <button
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-mono text-sm font-semibold text-slate-200 glass-panel glass-panel-hover border border-sky-500/20 hover:border-cyan-400/40 cursor-pointer"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download CV</span>
              </button>

              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl font-mono text-sm font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 hover:bg-emerald-900/60 hover:border-emerald-400/50 shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-all cursor-pointer"
              >
                <WhatsappIcon className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="pt-4 flex items-center gap-4 sm:gap-6 border-t border-sky-500/10">
              <span className="text-xs font-mono text-slate-500 tracking-wider uppercase">
                Direct Channels:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-sky-500/20 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 text-xs font-mono transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-sky-500/20 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 text-xs font-mono transition-all"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="perspective-1000"
            >
              <motion.div
                style={{
                  rotateX: rotate.x,
                  rotateY: rotate.y,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="relative rounded-2xl glass-panel p-5 sm:p-7 border border-sky-500/25 shadow-[0_0_60px_rgba(6,182,212,0.18)] space-y-5 group"
                data-cursor-hover="true"
              >
                <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-cyan-400/80" />
                <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-cyan-400/80" />
                <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-cyan-400/80" />
                <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-cyan-400/80" />

                <div className="flex items-center justify-between pb-3 border-b border-sky-500/15">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="font-mono text-xs text-slate-300 font-semibold tracking-wide">
                      MUHAMMAD MOOSA RAZA
                    </span>
                  </div>
                </div>

                <div className="relative rounded-xl overflow-hidden border-2 border-sky-500/30 group-hover:border-cyan-400/60 transition-colors shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-cyan-500/10 z-10 pointer-events-none" />

                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt="Muhammad Moosa Raza — AI Developer & Backend Engineer"
                    className="w-full h-80 sm:h-96 object-cover object-top filter brightness-105 contrast-105 group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
                    <div className="px-3 py-1.5 rounded-lg bg-[#0B0F17]/90 backdrop-blur-md border border-cyan-400/30 text-xs font-mono text-slate-200 flex items-center gap-2">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                      <span>AI / RAG ARCHITECT</span>
                    </div>

                    <div className="px-2.5 py-1.5 rounded-lg bg-[#0B0F17]/90 backdrop-blur-md border border-emerald-400/30 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span>ONLINE</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-xl bg-slate-950/70 border border-sky-500/15 space-y-1">
                    <div className="flex items-center gap-1.5 text-cyan-400 font-mono text-[11px]">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>PRIMARY STACK</span>
                    </div>
                    <p className="text-sm font-bold text-white font-mono">Python • FastAPI</p>
                    <p className="text-[10px] text-slate-400">MySQL • Firebase</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/70 border border-sky-500/15 space-y-1">
                    <div className="flex items-center gap-1.5 text-sky-400 font-mono text-[11px]">
                      <Database className="w-3.5 h-3.5" />
                      <span>AI & DESKTOP</span>
                    </div>
                    <p className="text-sm font-bold text-white font-mono">Tauri 2 • Ollama</p>
                    <p className="text-[10px] text-slate-400">Hybrid RAG • FAISS</p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-sky-500/15">
                  <span className="flex items-center gap-1 text-slate-300">
                    <Sparkles className="w-3 h-3 text-cyan-400" /> Production AI Systems
                  </span>
                  <span className="text-cyan-400 font-semibold">Lahore, PK</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
