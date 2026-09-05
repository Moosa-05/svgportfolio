import React from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Database,
  Brain,
  Layers,
  Sparkles,
  CheckCircle,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const About: React.FC = () => {
  const corePillars = [
    {
      title: 'Backend Systems & APIs',
      icon: <Database className="w-5 h-5 text-cyan-400" />,
      description:
        'Architecting robust RESTful APIs, microservices, and database models using Python, MySQL, and Firebase.',
      tags: ['Python', 'RESTful APIs', 'MySQL', 'Firebase', 'API Integration'],
    },
    {
      title: 'Generative AI & LLMs',
      icon: <Brain className="w-5 h-5 text-sky-400" />,
      description:
        'Engineering local-first and cloud AI applications with RAG pipelines, agentic workflows, and privacy-focused local models (Ollama).',
      tags: ['Generative AI', 'Hybrid RAG', 'Agentic Workflows', 'Local LLMs'],
    },
    {
      title: 'Machine Learning & Vision',
      icon: <Cpu className="w-5 h-5 text-indigo-400" />,
      description:
        'Building ML data pipelines, NLP text processing, speech analysis, and computer vision features into production software.',
      tags: ['Machine Learning', 'NLP', 'Computer Vision', 'Speech Analysis'],
    },
    {
      title: 'AI-Powered Applications',
      icon: <Layers className="w-5 h-5 text-emerald-400" />,
      description:
        'Transforming complex machine learning models into intuitive, high-performance desktop, web, and mobile user experiences.',
      tags: ['Tauri 2', 'FastAPI', 'React', 'Flutter', 'Full-Stack Integration'],
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-500/20 text-sky-400 font-mono text-xs uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Engineering Philosophy</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            BRIDGING <span className="text-gradient-cyan">INTELLIGENT AI</span> & BACKEND ARCHITECTURE
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light leading-relaxed">
            {PERSONAL_INFO.about.intro}
          </p>
        </div>

        {/* Bio & Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Main Bio Card */}
          <motion.div
            className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-sky-500/20 space-y-6 flex flex-col justify-between"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-cyan-400/60 shadow-[0_0_15px_rgba(6,182,212,0.3)] flex-shrink-0">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt="Muhammad Moosa Raza"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white font-display flex items-center gap-2">
                    <span>Full-Spectrum AI & Software Engineering</span>
                  </h3>
                  <span className="text-xs font-mono text-cyan-400">
                    Lahore, Pakistan • Open for Global Collaboration
                  </span>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed font-light text-sm sm:text-base">
                I focus on creating software at the intersection of robust backend infrastructure and cutting-edge artificial intelligence. Whether building local-first forensic tools or high-throughput RAG microservices, my work prioritizes performance, security, and developer clarity.
              </p>

              <div className="space-y-3 pt-2">
                {PERSONAL_INFO.about.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Tech Pills */}
            <div className="pt-6 border-t border-sky-500/15">
              <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                Core Competency Stack:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Python',
                  'RESTful APIs',
                  'Backend Systems',
                  'Databases',
                  'API Integration',
                  'Machine Learning',
                  'Generative AI',
                  'NLP',
                  'Computer Vision',
                  'AI Applications',
                ].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-lg bg-sky-950/60 border border-sky-500/25 text-cyan-300 text-xs font-mono font-medium hover:border-cyan-400/50 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Pillars Cards Grid */}
          <motion.div
            className="lg:col-span-5 grid grid-cols-1 gap-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {corePillars.map((pillar, idx) => (
              <div
                key={idx}
                className="glass-panel glass-panel-hover p-5 rounded-xl border border-sky-500/15 space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-900 border border-sky-500/20">
                      {pillar.icon}
                    </div>
                    <h4 className="text-base font-bold text-white font-display">{pillar.title}</h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-light">{pillar.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-300 border border-sky-500/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
