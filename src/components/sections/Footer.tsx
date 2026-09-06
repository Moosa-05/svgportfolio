import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative py-12 border-t border-white/10 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-display font-bold text-white tracking-tight text-sm">
              {PERSONAL_INFO.name}
            </span>
            <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              <span>AI Developer & Backend Engineer</span>
              <span>•</span>
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </div>

          <div className="text-center text-xs font-mono text-zinc-500">
            <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-lg bg-zinc-900 border border-white/10 text-zinc-400 hover:text-orange-400 hover:border-orange-500/30 transition-all cursor-pointer group"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
