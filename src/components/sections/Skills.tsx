import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Terminal, Database, Brain, Cpu, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, getSectionNumber } from '../../data/portfolioData';

// Technology items for horizontal showcase marquee
const SHOWCASE_TECHS = [
  { name: 'Python', category: 'Language & AI' },
  { name: 'FastAPI', category: 'Backend Framework' },
  { name: 'RESTful APIs', category: 'Architecture' },
  { name: 'MySQL', category: 'Relational DB' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Firebase', category: 'Real-Time NoSQL' },
  { name: 'Tauri 2', category: 'Desktop Core' },
  { name: 'Ollama', category: 'Local LLMs' },
  { name: 'FAISS', category: 'Vector Indexing' },
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Flutter', category: 'Mobile & Desktop' },
  { name: 'Generative AI', category: 'Specialty' },
  { name: 'Machine Learning', category: 'AI/ML' },
];

export const Skills: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionNumber = getSectionNumber('skills');
  const [selectedKey, setSelectedKey] = useState<string>('all');

  const filteredCategories =
    selectedKey === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.key === selectedKey);

  const getCategoryIcon = (key: string) => {
    switch (key) {
      case 'backend':
        return <Terminal className="w-4 h-4 text-orange-400" />;
      case 'databases':
        return <Database className="w-4 h-4 text-orange-400" />;
      case 'aiml':
        return <Brain className="w-4 h-4 text-red-400" />;
      case 'ai-apps':
        return <Cpu className="w-4 h-4 text-amber-400" />;
      case 'web':
        return <Globe className="w-4 h-4 text-orange-400" />;
      case 'tools':
        return <Wrench className="w-4 h-4 text-zinc-400" />;
      default:
        return <Terminal className="w-4 h-4 text-orange-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#050505]/70">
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
            {sectionNumber} / Skills
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            TECHNICAL ARCHITECTURE & <span className="text-gradient-orange">TOOLING</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg font-light">
            Core tech stack competencies categorized across backend systems, databases, machine learning, and application architecture.
          </p>
        </motion.div>

        {/* Horizontal Technology Showcase Marquee */}
        <motion.div
          className="relative w-full overflow-hidden py-4 border-y border-white/10 bg-[#0A0A0A]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee gap-6">
            {[...SHOWCASE_TECHS, ...SHOWCASE_TECHS].map((tech, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 px-4 py-2 rounded-lg bg-zinc-900/80 border border-white/5 whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-orange-500" />
                <span className="text-xs font-mono text-zinc-200 font-semibold">{tech.name}</span>
                <span className="text-[10px] font-mono text-zinc-500">[{tech.category}]</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setSelectedKey('all')}
            className={`px-4 py-2 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer ${
              selectedKey === 'all'
                ? 'bg-orange-500/10 text-orange-400 border border-orange-500/40 font-semibold'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-white/5'
            }`}
          >
            All Competencies
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedKey(cat.key)}
              className={`px-4 py-2 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer ${
                selectedKey === cat.key
                  ? 'bg-orange-500/10 text-orange-400 border border-orange-500/40 font-semibold'
                  : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-white/5'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Open Editorial Grid List (No Thick Card Borders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCategories.map((category, idx) => (
            <motion.div
              key={category.key}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 pt-4 border-t border-white/10"
            >
              {/* Category Title Header */}
              <div className="flex items-center gap-3 pb-2 border-b border-white/5">
                <div className="p-1.5 rounded bg-zinc-900 border border-white/10">
                  {getCategoryIcon(category.key)}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-display tracking-wide">
                    {category.title}
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {category.skills.length} Technical Items
                  </span>
                </div>
              </div>

              {/* Clean Editorial List Presentation */}
              <div className="space-y-1.5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-between py-1 px-1.5 rounded hover:bg-zinc-900/60 transition-colors"
                  >
                    <span className="text-xs font-mono text-zinc-300">
                      {skill.name}
                    </span>
                    {skill.badge ? (
                      <span className="text-[10px] font-mono text-orange-400 bg-orange-950/40 px-2 py-0.5 rounded border border-orange-500/20">
                        {skill.badge}
                      </span>
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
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
