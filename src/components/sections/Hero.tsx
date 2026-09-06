import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Download, ArrowDown } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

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
      className="relative min-h-[90vh] pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#050505]/70"
    >
      {/* Soft Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[300px] bg-orange-500/10 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[300px] bg-red-500/5 rounded-full blur-[160px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Editorial Typography & Actions */}
          <motion.div
            className="lg:col-span-7 space-y-7 text-left order-1"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Location & Role Metadata Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-white/10 text-xs font-mono text-orange-400 tracking-wider uppercase font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />
              <span>{PERSONAL_INFO.location}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-300">AI DEVELOPER & BACKEND ENGINEER</span>
            </div>

            {/* Headline Name */}
            <div className="space-y-1">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.05]">
                MUHAMMAD <br />
                <span className="text-gradient-orange">MOOSA RAZA</span>
              </h1>
            </div>

            {/* Short positioning statement */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed font-light">
              {PERSONAL_INFO.tagline}
            </p>

            {/* Primary CTAs with Framer Motion hover & tap states */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.a
                href="#projects"
                whileHover={shouldReduceMotion ? {} : { scale: 1.03, y: -2 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-orange-500 hover:bg-orange-400 shadow-[0_0_25px_rgba(249,115,22,0.3)] transition-all cursor-pointer group"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </motion.a>

              <motion.button
                onClick={handleDownloadCV}
                whileHover={shouldReduceMotion ? {} : { scale: 1.03, y: -2 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-mono text-xs font-semibold text-zinc-200 bg-zinc-900/90 border border-white/10 hover:border-orange-500/40 hover:text-white transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-orange-400" />
                <span>Download CV</span>
              </motion.button>
            </div>

            {/* Social channels */}
            <div className="pt-4 flex items-center gap-5 border-t border-white/10 text-xs font-mono text-zinc-400">
              <span className="text-zinc-500 uppercase tracking-widest">Connect:</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-orange-400 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span className="text-zinc-700">•</span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-orange-400 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Dedicated Portrait Element with Face as Focal Point */}
          <motion.div
            className="lg:col-span-5 flex justify-center items-center order-2 lg:order-2"
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Frameless Hero Portrait using background.png with progressive bottom mask fade */}
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none h-[420px] sm:h-[500px] lg:h-[580px] flex justify-center items-start overflow-hidden">
              
              {/* background.png Image Element - 100% Opaque & Sharp Face at top, Fading at Bottom */}
              <img
                src="/background.png"
                alt="Muhammad Moosa Raza Hero Portrait"
                className="w-full h-full object-cover object-top sm:object-[center_10%] filter brightness-110 contrast-105 select-none pointer-events-none"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.7) 75%, rgba(0,0,0,0) 98%)',
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 50%, rgba(0,0,0,0.7) 75%, rgba(0,0,0,0) 98%)',
                }}
              />

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
