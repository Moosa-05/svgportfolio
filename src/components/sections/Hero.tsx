import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/SocialIcons';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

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
      className="relative min-h-[90vh] pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-orange-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          
          {/* Main Editorial Copy */}
          <motion.div
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Minimal Location & Role Tag */}
            <div className="inline-flex items-center gap-2 text-xs font-mono text-orange-400 tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
              <span className="uppercase font-semibold">{PERSONAL_INFO.location}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">AI DEVELOPER & BACKEND ENGINEER</span>
            </div>

            {/* Headline Name */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.05]">
                MUHAMMAD <br />
                <span className="text-gradient-orange">MOOSA RAZA</span>
              </h1>
            </div>

            {/* Short positioning statement */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed font-light">
              {PERSONAL_INFO.tagline}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg font-mono text-xs font-bold text-zinc-950 bg-orange-500 hover:bg-orange-400 shadow-[0_0_25px_rgba(249,115,22,0.3)] transition-all cursor-pointer group"
              >
                <span>View Projects</span>
                <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
              </a>

              <button
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-mono text-xs font-semibold text-zinc-200 bg-zinc-900/90 border border-white/10 hover:border-orange-500/40 hover:text-white transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-orange-400" />
                <span>Download CV</span>
              </button>

              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg font-mono text-xs font-medium text-emerald-400 bg-emerald-950/30 border border-emerald-500/20 hover:bg-emerald-950/50 hover:border-emerald-500/40 transition-all cursor-pointer"
              >
                <WhatsappIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Social channels */}
            <div className="pt-4 flex items-center gap-4 border-t border-white/10">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                Connect:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-orange-400 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <span className="text-zinc-700">•</span>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-orange-400 transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Profile Image Visual Anchor */}
          <motion.div
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-full max-w-sm sm:max-w-md group">
              {/* Subtle background glow */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-500/20 via-red-500/10 to-transparent blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />

              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0A0A0A] p-2 group-hover:border-orange-500/40 transition-all shadow-2xl">
                <div className="relative rounded-xl overflow-hidden aspect-[4/5]">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt="Muhammad Moosa Raza — AI Developer & Backend Engineer"
                    className="w-full h-full object-cover object-top filter brightness-105 contrast-105 group-hover:scale-103 transition-transform duration-700"
                  />
                  {/* Subtle vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent opacity-80" />

                  {/* Clean Bottom Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-bold text-white font-display">
                        Muhammad Moosa Raza
                      </h2>
                      <p className="text-[11px] font-mono text-orange-400">
                        AI Applications & Backend Systems
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
