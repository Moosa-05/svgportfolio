import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { GraduationCap, Users, Calendar, ChevronDown, CheckCircle2 } from 'lucide-react';
import { EDUCATION_LIST, LEADERSHIP_LIST, getSectionNumber } from '../../data/portfolioData';

interface UnifiedItem {
  id: string;
  type: 'Education' | 'Achievement';
  title: string;
  subtitle: string;
  period: string;
  badge?: string;
  details: string;
  highlights?: string[];
}

export const Education: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionNumber = getSectionNumber('education');

  const items: UnifiedItem[] = [
    {
      id: 'edu-1',
      type: 'Education',
      title: EDUCATION_LIST[0].degree,
      subtitle: EDUCATION_LIST[0].institution,
      period: EDUCATION_LIST[0].period,
      badge: EDUCATION_LIST[0].status,
      details: EDUCATION_LIST[0].details || '',
    },
    {
      id: 'edu-2',
      type: 'Education',
      title: EDUCATION_LIST[1].degree,
      subtitle: EDUCATION_LIST[1].institution,
      period: EDUCATION_LIST[1].period,
      badge: EDUCATION_LIST[1].status,
      details: EDUCATION_LIST[1].details || '',
    },
    {
      id: 'ach-1',
      type: 'Achievement',
      title: LEADERSHIP_LIST[0].role,
      subtitle: LEADERSHIP_LIST[0].organization,
      period: LEADERSHIP_LIST[0].period,
      badge: 'Community Leadership',
      details: LEADERSHIP_LIST[0].description,
      highlights: LEADERSHIP_LIST[0].highlights,
    },
    {
      id: 'ach-2',
      type: 'Achievement',
      title: LEADERSHIP_LIST[1].role,
      subtitle: LEADERSHIP_LIST[1].organization,
      period: LEADERSHIP_LIST[1].period,
      badge: 'Specialized Training',
      details: LEADERSHIP_LIST[1].description,
      highlights: LEADERSHIP_LIST[1].highlights,
    },
  ];

  const [expandedId, setExpandedId] = useState<string | null>(items[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#070707]/70 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <motion.div
          className="space-y-4 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-mono text-orange-400 tracking-widest uppercase font-semibold">
            {sectionNumber} / Education & Achievements
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            ACADEMIC FOUNDATION & <span className="text-gradient-orange">COMMUNITY</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg font-light">
            Formal computer science education background, developer community leadership, and technical networking training.
          </p>
        </motion.div>

        {/* 4 Compact Expandable Panels with Open Layout */}
        <div className="max-w-4xl mx-auto space-y-3">
          {items.map((item, idx) => {
            const isExpanded = expandedId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="panel-editorial rounded-xl border border-white/10 overflow-hidden transition-all"
              >
                {/* Compact Closed State Bar */}
                <button
                  onClick={() => toggleExpand(item.id)}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-zinc-900/60 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="p-2 rounded-lg bg-zinc-900 border border-white/10 text-orange-400 flex-shrink-0">
                      {item.type === 'Education' ? (
                        <GraduationCap className="w-5 h-5" />
                      ) : (
                        <Users className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-white font-display truncate">
                          {item.title}
                        </h3>
                        {item.badge && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-orange-950/40 text-orange-400 border border-orange-500/20 flex-shrink-0">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-mono text-zinc-400 truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-shrink-0">
                    <span className="text-xs font-mono text-zinc-500 hidden sm:flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                      {item.period}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-orange-400' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Expanded Details State */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-white/5 bg-[#050505]"
                    >
                      <div className="p-6 space-y-4">
                        <div className="sm:hidden text-xs font-mono text-zinc-500 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-orange-400" />
                          <span>{item.period}</span>
                        </div>

                        <p className="text-sm text-zinc-300 font-light leading-relaxed">
                          {item.details}
                        </p>

                        {item.highlights && item.highlights.length > 0 && (
                          <div className="pt-2 flex flex-wrap gap-2">
                            {item.highlights.map((hl) => (
                              <span
                                key={hl}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 text-orange-400 border border-white/10 text-xs font-mono"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-orange-400" />
                                {hl}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
