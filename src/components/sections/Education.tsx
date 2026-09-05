import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Building2 } from 'lucide-react';
import { EDUCATION_LIST } from '../../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-500/20 text-sky-400 font-mono text-xs uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            EDUCATION & <span className="text-gradient-cyan">FOUNDATION</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light">
            Formal computer science and engineering education background.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-panel glass-panel-hover p-8 rounded-2xl border border-sky-500/20 space-y-4 relative overflow-hidden"
            >
              {edu.status && (
                <span className="absolute top-6 right-6 px-2.5 py-1 rounded bg-sky-950/80 border border-sky-500/30 text-cyan-300 text-[11px] font-mono font-bold">
                  {edu.status}
                </span>
              )}

              <div className="p-3 w-fit rounded-xl bg-slate-950 border border-sky-500/20 text-cyan-400">
                <GraduationCap className="w-6 h-6" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white font-display leading-snug">
                  {edu.degree}
                </h3>
                <div className="flex items-center gap-2 text-sky-400 font-mono text-xs mt-2">
                  <Building2 className="w-4 h-4" />
                  <span>{edu.institution}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-slate-400 pt-1">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span>{edu.period}</span>
              </div>

              {edu.details && (
                <p className="text-xs text-slate-300 font-light leading-relaxed pt-2 border-t border-sky-500/15">
                  {edu.details}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
