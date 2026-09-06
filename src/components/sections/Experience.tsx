import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';
import { EXPERIENCES, getSectionNumber } from '../../data/portfolioData';

export const Experience: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionNumber = getSectionNumber('experience');
  const [activeId, setActiveId] = useState<string>(EXPERIENCES[0].id);

  const activeExp = EXPERIENCES.find((e) => e.id === activeId) || EXPERIENCES[0];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#070707]/70 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <motion.div
          className="space-y-4 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-mono text-orange-400 tracking-widest uppercase font-semibold">
            {sectionNumber} / Experience
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            ENGINEERING <span className="text-gradient-orange">HISTORY & IMPACT</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg font-light">
            Production experience building backend microservices, REST APIs, machine learning pipelines, and desktop applications.
          </p>
        </motion.div>

        {/* 2026 Modern Interactive Split Experience Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Experience Index List (Editorial Timeline Index) */}
          <motion.div
            className="lg:col-span-5 space-y-2 border-l border-white/10 pl-4 sm:pl-6"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 block mb-4">
              Career Timeline (Select to inspect)
            </span>
            {EXPERIENCES.map((exp, idx) => {
              const isActive = exp.id === activeId;
              return (
                <button
                  key={exp.id}
                  onClick={() => setActiveId(exp.id)}
                  className={`w-full text-left py-3 px-4 rounded-lg transition-all duration-200 cursor-pointer relative ${
                    isActive
                      ? 'bg-zinc-900/90 text-white font-semibold border-l-2 border-orange-500'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-orange-400 font-bold">
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">
                      {exp.period}
                    </span>
                  </div>

                  <h3 className={`text-sm font-bold font-display mt-1 ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                    {exp.role}
                  </h3>

                  <div className="flex items-center justify-between text-xs font-mono mt-0.5 text-zinc-400">
                    <span>{exp.company}</span>
                    <span className="text-[10px] text-zinc-500 uppercase">{exp.type}</span>
                  </div>
                </button>
              );
            })}
          </motion.div>

          {/* Right Column: Detailed Experience Panel */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExp.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -15 }}
                transition={{ duration: 0.3 }}
                className="panel-editorial p-8 rounded-2xl border border-white/10 space-y-6"
              >
                {/* Role Header */}
                <div className="border-b border-white/10 pb-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-orange-400 font-semibold tracking-wider uppercase">
                      {activeExp.type} Position
                    </span>
                    <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-orange-400" />
                        {activeExp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                        {activeExp.location}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl font-extrabold text-white font-display">
                    {activeExp.role}
                  </h3>
                  <p className="text-base font-mono text-orange-400">
                    {activeExp.company}
                  </p>
                </div>

                {/* Key Responsibilities & Impact */}
                <div className="space-y-4">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                    Core Responsibilities & Deliverables:
                  </h4>
                  <ul className="space-y-3">
                    {activeExp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed font-light">
                        <ChevronRight className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Summary */}
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                    Technologies Applied:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeExp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-zinc-900 border border-white/10 text-xs font-mono text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
