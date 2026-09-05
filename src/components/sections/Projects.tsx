import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderGit2,
  Sparkles,
  CheckCircle2,
  X,
  Code2,
  ArrowUpRight,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../../data/portfolioData';
import type { ProjectItem } from '../../data/portfolioData';
import { GithubIcon } from '../ui/SocialIcons';

const CATEGORIES = ['All Projects', 'Desktop & Systems', 'AI & RAG', 'Web & APIs', 'Mobile & AI'] as const;

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({
      x: -y * 0.03,
      y: x * 0.03,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000 h-full"
    >
      <motion.div
        layout
        style={{
          rotateX: rotate.x,
          rotateY: rotate.y,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="glass-panel glass-panel-hover rounded-2xl border border-sky-500/20 p-6 flex flex-col justify-between h-full group relative overflow-hidden shadow-lg cursor-pointer"
        onClick={() => onSelect(project)}
        data-cursor-hover="true"
      >
        {/* Glow Accent */}
        <div className="absolute -top-12 -right-12 w-28 h-28 bg-cyan-500/10 rounded-full blur-xl group-hover:bg-cyan-400/25 transition-all duration-300 pointer-events-none" />

        <div className="space-y-4 relative z-10">
          {/* Category Pill & Github Action */}
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-md bg-sky-950/80 border border-sky-500/30 text-cyan-300 text-[11px] font-mono font-semibold">
              {project.category}
            </span>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900/80 border border-sky-500/20 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors"
                title="View GitHub Repository"
                onClick={(e) => e.stopPropagation()}
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Title & Subtitle */}
          <div>
            <h3 className="text-xl font-bold text-white font-display group-hover:text-cyan-300 transition-colors leading-snug">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-sky-400/80 mt-1">{project.subtitle}</p>
          </div>

          {/* Description */}
          <p className="text-xs text-slate-300 leading-relaxed font-light line-clamp-3">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950 text-slate-300 border border-sky-500/15"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-6 mt-6 border-t border-sky-500/15 flex items-center justify-between relative z-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 group-hover:text-cyan-300 font-semibold">
            <span>Inspect Architecture</span>
            <Sparkles className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
          </div>

          <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>
      </motion.div>
    </div>
  );
};

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All Projects');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All Projects'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="space-y-4 mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-500/20 text-sky-400 font-mono text-xs uppercase tracking-widest">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Software Engineering Work</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            INTELLIGENT <span className="text-gradient-cyan">AI & BACKEND PRODUCTS</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light">
            Real production systems spanning offline AI desktop tools, hybrid RAG platforms, automated web forensics, and intelligent chatbots.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-sky-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.2)] font-semibold'
                    : 'glass-panel text-slate-400 hover:text-slate-200 border-sky-500/10 hover:border-sky-500/30'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Cards Showcase */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal View */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.25)] space-y-6"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 rounded-lg bg-slate-900 border border-sky-500/20 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2 pr-10">
                <span className="px-2.5 py-1 rounded bg-sky-950 border border-sky-500/30 text-cyan-300 text-xs font-mono">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl font-bold text-white font-display">
                  {selectedProject.title}
                </h3>
                <p className="text-xs font-mono text-sky-400">{selectedProject.subtitle}</p>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed font-light">
                {selectedProject.description}
              </p>

              {selectedProject.architectureNotes && (
                <div className="p-4 rounded-xl bg-slate-950/80 border border-sky-500/20 space-y-1">
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
                    <Code2 className="w-4 h-4" />
                    <span>System Architecture Highlights</span>
                  </div>
                  <p className="text-xs font-mono text-slate-300">{selectedProject.architectureNotes}</p>
                </div>
              )}

              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Engineering Capabilities & Features:
                </h4>
                <div className="space-y-2">
                  {selectedProject.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-sky-500/15">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Tech Stack:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-sky-950/70 border border-sky-500/20 text-cyan-300 text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-sky-500/15 flex items-center justify-between">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-400 text-slate-950 font-mono text-xs font-bold hover:brightness-110 cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View GitHub Source</span>
                  </a>
                ) : (
                  <span className="text-xs font-mono text-slate-500">Repository Private</span>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg bg-slate-900 border border-sky-500/20 text-slate-300 text-xs font-mono hover:bg-slate-800 cursor-pointer"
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
