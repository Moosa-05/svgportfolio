import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { PERSONAL_INFO, getSectionNumber } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/SocialIcons';

export const Contact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionNumber = getSectionNumber('contact');

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      `Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Sender Name: ${formData.name}\nSender Email: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    
    window.location.href = mailtoUrl;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 5000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#050505]/70">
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
            {sectionNumber} / Contact
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            INITIATE <span className="text-gradient-orange">COLLABORATION</span>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg font-light">
            Open for AI application development, backend architecture microservices, and technical engineering roles.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left Column: Direct Channels (Open Editorial List) */}
          <motion.div
            className="lg:col-span-5 panel-editorial p-8 rounded-2xl border border-white/10 space-y-8"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div>
              <h3 className="text-2xl font-bold text-white font-display">
                {PERSONAL_INFO.name}
              </h3>
              <p className="text-xs font-mono text-orange-400 mt-1">{PERSONAL_INFO.title}</p>
            </div>

            {/* Open Editorial List instead of separate nested card boxes */}
            <div className="space-y-4 pt-2 border-t border-white/10">
              
              {/* WhatsApp Direct Chat */}
              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3 px-3 rounded-lg hover:bg-emerald-950/20 border border-transparent hover:border-emerald-500/30 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-950/60 text-emerald-400">
                    <WhatsappIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-emerald-400 font-bold block">
                      Direct WhatsApp Chat
                    </span>
                    <span className="text-xs text-zinc-300 font-mono">+92 301 9450822</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400 group-hover:translate-x-1 transition-transform">
                  Chat →
                </span>
              </a>

              {/* Email */}
              <div className="flex items-center justify-between py-3 px-3 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-zinc-900 text-orange-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase block">Email</span>
                    <a
                      href={PERSONAL_INFO.emailUrl}
                      className="text-xs font-mono font-semibold text-zinc-200 hover:text-orange-400 transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded bg-zinc-900 border border-white/10 text-zinc-400 hover:text-orange-400 transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 py-3 px-3 border-b border-white/5">
                <div className="p-2 rounded bg-zinc-900 text-orange-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">Phone</span>
                  <a
                    href={PERSONAL_INFO.phoneUrl}
                    className="text-xs font-mono font-semibold text-zinc-200 hover:text-orange-400 transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 py-3 px-3">
                <div className="p-2 rounded bg-zinc-900 text-orange-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block">Location</span>
                  <span className="text-xs font-semibold text-zinc-200">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            {/* Social channels */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block">
                Professional Channels
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-zinc-300 hover:text-orange-400 hover:border-orange-500/40 text-xs font-mono transition-all cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-900 border border-white/10 text-zinc-300 hover:text-orange-400 hover:border-orange-500/40 text-xs font-mono transition-all cursor-pointer"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Direct Message Form */}
          <motion.div
            className="lg:col-span-7 panel-editorial p-8 rounded-2xl border border-white/10 space-y-6"
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white font-display">Send a Direct Message</h3>
              <p className="text-xs font-mono text-zinc-400">
                Dispatches directly to Muhammad Moosa Raza via default email client.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl bg-orange-950/30 border border-orange-500/30 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-orange-400 mx-auto" />
                <h4 className="text-base font-bold text-white font-display">Message Transmitted!</h4>
                <p className="text-xs font-mono text-zinc-300">
                  Thank you for connecting. Muhammad Moosa Raza will respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
                    Project / Inquiry Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your requirements or inquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 text-white text-sm font-sans focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-mono text-xs font-bold text-zinc-950 bg-orange-500 hover:bg-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.25)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
