import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Database, Brain, Sparkles, Wrench, Globe, Check } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedKey, setSelectedKey] = useState<string>('all');

  const filteredCategories =
    selectedKey === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.key === selectedKey);

  const getCategoryIcon = (key: string) => {
    switch (key) {
      case 'backend':
        return <Terminal className="w-5 h-5 text-cyan-400" />;
      case 'databases':
        return <Database className="w-5 h-5 text-sky-400" />;
      case 'aiml':
        return <Brain className="w-5 h-5 text-purple-400" />;
      case 'ai-apps':
        return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 'web':
        return <Globe className="w-5 h-5 text-indigo-400" />;
      case 'tools':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-500/20 text-sky-400 font-mono text-xs uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            SKILL MATRIX & <span className="text-gradient-cyan">TOOLING</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light">
            Core stack competencies categorized across AI engineering, backend systems, database modeling, and software tools.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setSelectedKey('all')}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer ${
              selectedKey === 'all'
                ? 'bg-gradient-to-r from-cyan-500/20 to-sky-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.2)] font-semibold'
                : 'glass-panel text-slate-400 hover:text-slate-200 border-sky-500/10'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedKey(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer ${
                selectedKey === cat.key
                  ? 'bg-gradient-to-r from-cyan-500/20 to-sky-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.2)] font-semibold'
                  : 'glass-panel text-slate-400 hover:text-slate-200 border-sky-500/10'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((category, idx) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-sky-500/20 space-y-4"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 pb-3 border-b border-sky-500/15">
                <div className="p-2 rounded-xl bg-slate-950 border border-sky-500/20">
                  {getCategoryIcon(category.key)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-display">{category.title}</h3>
                  <span className="text-[10px] font-mono text-slate-500">
                    {category.skills.length} Competencies
                  </span>
                </div>
              </div>

              {/* Skill Items List */}
              <div className="flex flex-wrap gap-2 pt-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950/70 border border-sky-500/15 hover:border-cyan-400/40 transition-colors group cursor-default"
                  >
                    <Check className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <span className="text-xs font-mono text-slate-200 group-hover:text-cyan-300">
                      {skill.name}
                    </span>
                    {skill.badge && (
                      <span className="ml-1 px-1.5 py-0.5 rounded text-[9px] font-mono bg-sky-900/50 text-cyan-300 border border-sky-500/30">
                        {skill.badge}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
