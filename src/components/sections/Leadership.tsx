import React from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, Network, CheckCircle2 } from 'lucide-react';
import { LEADERSHIP_LIST } from '../../data/portfolioData';

export const Leadership: React.FC = () => {
  return (
    <section id="leadership" className="py-20 relative overflow-hidden bg-tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-500/20 text-sky-400 font-mono text-xs uppercase tracking-widest">
            <Users className="w-3.5 h-3.5" />
            <span>Community & Training</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            LEADERSHIP & <span className="text-gradient-cyan">COMMUNITY</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light">
            Technical leadership, developer community workshops, and specialized training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {LEADERSHIP_LIST.map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-panel glass-panel-hover p-8 rounded-2xl border border-sky-500/20 space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-slate-950 border border-sky-500/20 text-cyan-400">
                  {idx === 0 ? <Users className="w-6 h-6" /> : <Network className="w-6 h-6" />}
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-500/20 text-xs font-mono text-cyan-300">
                  <Calendar className="w-3 h-3 text-cyan-400" />
                  <span>{item.period}</span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white font-display">{item.role}</h3>
                <p className="text-xs font-mono text-sky-400 mt-1">{item.organization}</p>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light">
                {item.description}
              </p>

              {item.highlights && (
                <div className="pt-4 border-t border-sky-500/15 flex flex-wrap gap-2">
                  {item.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-950/70 text-cyan-300 border border-sky-500/20 text-xs font-mono"
                    >
                      <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                      {hl}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
