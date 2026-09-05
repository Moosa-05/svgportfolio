import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-tech-grid">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-sky-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="space-y-4 mb-20 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-500/20 text-sky-400 font-mono text-xs uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career History</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            ENGINEERING <span className="text-gradient-cyan">EXPERIENCE</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light">
            Production experience building backend systems, REST APIs, and machine learning solutions.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-sky-500/30 to-purple-600/20 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 z-20 hidden sm:flex items-center justify-center">
                    <div className="w-9 h-9 rounded-full bg-[#0B0F17] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                      <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
                    </div>
                  </div>

                  <div className="w-full sm:w-1/2 sm:px-8">
                    <div className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-2xl border border-sky-500/20 space-y-4 relative">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-500/15 pb-4">
                        <span className="px-2.5 py-1 rounded bg-sky-950/80 border border-sky-500/30 text-cyan-300 text-xs font-mono font-bold">
                          {exp.role}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-800">
                          {exp.type}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-white font-display flex items-center gap-2">
                          <span>{exp.company}</span>
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 mt-2">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-sky-400" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      <ul className="space-y-2 pt-2">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2.5 text-slate-300 text-xs sm:text-sm leading-relaxed">
                            <ChevronRight className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-sky-500/15 flex flex-wrap gap-1.5">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded text-[10px] font-mono bg-sky-950/50 text-cyan-300 border border-sky-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
