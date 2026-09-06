import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  X,
  Code2,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { FEATURED_PROJECTS, getSectionNumber } from '../../data/portfolioData';
import type { ProjectItem } from '../../data/portfolioData';
import { GithubIcon } from '../ui/SocialIcons';

const CATEGORIES = ['All Projects', 'Desktop & Systems', 'AI & RAG', 'Web & APIs', 'Mobile & AI'] as const;

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onSelect }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="panel-editorial panel-editorial-hover rounded-xl border border-white/10 p-6 flex flex-col justify-between h-full group cursor-pointer relative overflow-hidden"
      onClick={() => onSelect(project)}
      data-cursor-hover="true"
    >
      {/* Top Header: Category Tag & GitHub icon */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-semibold uppercase text-orange-400 tracking-wider">
            {project.category}
          </span>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg bg-zinc-900 text-zinc-400 hover:text-orange-400 transition-colors"
              title="View GitHub Repository"
              onClick={(e) => e.stopPropagation()}
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          )}
        </div>

        {/* Title & Subtitle */}
        <div>
          <h3 className="text-xl font-bold text-white font-display group-hover:text-orange-400 transition-colors leading-snug">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-zinc-400 mt-1">{project.subtitle}</p>
        </div>

        {/* Concise 1-line Teaser Description (Discovery-focused) */}
        <p className="text-xs text-zinc-300 leading-relaxed font-light line-clamp-2">
          {project.description}
        </p>

        {/* Tech Stack Preview Tags */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[10px] font-mono bg-zinc-900 text-zinc-400 border border-white/5"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-zinc-900 text-zinc-500">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Discovery Interaction Footer */}
      <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between">
        <span className="text-xs font-mono text-orange-400 group-hover:text-orange-300 font-medium">
          Inspect Architecture
        </span>
        <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionNumber = getSectionNumber('projects');
  const [activeCategory, setActiveCategory] = useState<string>('All Projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#050505]">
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
            {sectionNumber} / Projects
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            FEATURED <span className="text-gradient-orange">ENGINEERING WORK</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg font-light">
            Production systems spanning offline AI desktop tools, hybrid RAG platforms, automated web forensics, and intelligent chatbots.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-orange-500/10 text-orange-400 border border-orange-500/40 font-semibold'
                    : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-white/5'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Showcase Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Elegant Architecture Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
              className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#0A0A0A] p-6 sm:p-8 rounded-2xl border border-orange-500/30 shadow-[0_0_50px_rgba(249,115,22,0.15)] space-y-6"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2 pr-10">
                <span className="text-xs font-mono text-orange-400 font-semibold uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl font-bold text-white font-display">
                  {selectedProject.title}
                </h3>
                <p className="text-xs font-mono text-zinc-400">{selectedProject.subtitle}</p>
              </div>

              <p className="text-zinc-300 text-sm leading-relaxed font-light">
                {selectedProject.description}
              </p>

              {selectedProject.architectureNotes && (
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-white/10 space-y-1">
                  <div className="flex items-center gap-2 text-orange-400 font-mono text-xs font-bold">
                    <Code2 className="w-4 h-4" />
                    <span>System Architecture Notes</span>
                  </div>
                  <p className="text-xs font-mono text-zinc-300 leading-relaxed">
                    {selectedProject.architectureNotes}
                  </p>
                </div>
              )}

              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Engineering Capabilities & Features:
                </h4>
                <div className="space-y-2">
                  {selectedProject.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Tech Stack:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-zinc-900 border border-white/10 text-orange-400 text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500 text-zinc-950 font-mono text-xs font-bold hover:bg-orange-400 cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View GitHub Source</span>
                  </a>
                ) : (
                  <span className="text-xs font-mono text-zinc-500">Repository Private</span>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-300 text-xs font-mono hover:bg-zinc-800 cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
