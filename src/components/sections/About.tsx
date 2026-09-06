import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO, getSectionNumber } from '../../data/portfolioData';

export const About: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const sectionNumber = getSectionNumber('about');

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#070707]/70 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Core Statement */}
          <motion.div
            className="lg:col-span-5 space-y-6"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="space-y-3">
              <span className="text-xs font-mono text-orange-400 tracking-widest uppercase font-semibold">
                {sectionNumber} / About
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-display leading-tight">
                ENGINEERING INTELLECT & <span className="text-gradient-orange">BACKEND RIGOR</span>
              </h2>
            </div>

            <p className="text-base text-zinc-300 leading-relaxed font-light">
              {PERSONAL_INFO.about.intro}
            </p>

            <p className="text-sm text-zinc-400 leading-relaxed font-light">
              I focus on creating software at the intersection of robust backend infrastructure and artificial intelligence. Whether architecting high-throughput microservices or local-first AI tools, my work prioritizes performance, security, and developer clarity.
            </p>
          </motion.div>

          {/* Right Column: Open Editorial Principles List (No Boxed Cards) */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 border-b border-white/10 pb-3">
              Engineering Focus & Principles
            </h3>

            {/* Clean open list with subtle border dividers instead of boxed cards */}
            <div className="space-y-4 pt-1">
              {PERSONAL_INFO.about.bullets.map((bullet, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex items-start gap-4 pb-4 border-b border-white/5 last:border-b-0"
                >
                  <span className="text-xs font-mono text-orange-400 font-bold mt-0.5">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm text-zinc-200 leading-relaxed font-light">
                      {bullet}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
