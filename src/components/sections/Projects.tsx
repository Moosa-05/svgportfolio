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
      className="panel-editorial panel-editorial-hover rounded-xl border border-white/10 flex flex-col justify-between h-full group cursor-pointer relative overflow-hidden"
      onClick={() => onSelect(project)}
      data-cursor-hover="true"
    >
      <div className="space-y-4">
        {/* Realistic Project UI Mockup Visual */}
        {project.image && (
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-t-xl bg-zinc-900 border-b border-white/10">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            {/* Subtle Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />
            
            {/* Top Category Badge Overlay */}
            <div className="absolute top-3 left-3">
              <span className="px-2.5 py-1 rounded bg-[#0A0A0A]/90 backdrop-blur-md border border-white/10 text-[10px] font-mono font-semibold uppercase text-orange-400">
                {project.category}
              </span>
            </div>
          </div>
        )}

        <div className="p-5 pt-1 space-y-3">
          {/* Title & Subtitle */}
          <div>
            <h3 className="text-lg font-bold text-white font-display group-hover:text-orange-400 transition-colors leading-snug">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-zinc-400 mt-0.5">{project.subtitle}</p>
          </div>

          {/* Concise Description */}
          <p className="text-xs text-zinc-300 leading-relaxed font-light line-clamp-2">
            {project.description}
          </p>

          {/* Tech Stack Preview Tags */}
          <div className="flex flex-wrap gap-1.5 pt-1">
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
      </div>

      {/* Discovery Interaction Footer */}
      <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between">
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
    <section id="projects" className="py-24 relative overflow-hidden bg-[#050505]/70">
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

      {/* Architecture Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95, y: shouldReduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95, y: shouldReduceMotion ? 0 : 10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0A0A0A] p-6 sm:p-8 rounded-2xl border border-orange-500/30 shadow-[0_0_50px_rgba(249,115,22,0.15)] space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white cursor-pointer z-10"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Project Image Header inside Modal */}
              {selectedProject.image && (
                <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/10 bg-zinc-900">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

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
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500 text-zinc-950 font-mono text-xs font-bold hover:bg-orange-400 transition-colors cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View GitHub Source</span>
                  </a>
                ) : (
                  <span className="text-xs font-mono text-zinc-500">Repository Private</span>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg bg-zinc-900 border border-white/10 text-zinc-300 text-xs font-mono hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
