import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from '../ui/SocialIcons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Dispatch real email client pre-filled with form message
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
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="space-y-4 mb-16 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-950/80 border border-sky-500/20 text-sky-400 font-mono text-xs uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5" />
            <span>Initiate Collaboration</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-display">
            LET'S BUILD <span className="text-gradient-cyan">SOMETHING INTELLIGENT</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg font-light">
            Open for AI application development, backend architecture, microservices, and technical leadership opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          <motion.div
            className="lg:col-span-5 glass-panel p-8 rounded-2xl border border-sky-500/20 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="text-2xl font-bold text-white font-display">
                {PERSONAL_INFO.name}
              </h3>
              <p className="text-xs font-mono text-cyan-400 mt-1">{PERSONAL_INFO.title}</p>
            </div>

            <div className="space-y-5">
              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400/60 hover:bg-emerald-900/40 transition-all group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-emerald-900/60 text-emerald-400">
                    <WhatsappIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-emerald-400 font-bold block">
                      Direct WhatsApp Chat
                    </span>
                    <span className="text-xs text-slate-300 font-mono">+92 301 9450822</span>
                  </div>
                </div>
                <span className="text-xs font-mono text-emerald-400 group-hover:translate-x-1 transition-transform">
                  Chat Now →
                </span>
              </a>

              <div className="flex items-start gap-4 p-3 rounded-xl bg-slate-950/60 border border-sky-500/15">
                <div className="p-2.5 rounded-lg bg-slate-900 text-purple-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                    Email Client
                  </span>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <a
                      href={PERSONAL_INFO.emailUrl}
                      className="text-sm font-mono font-semibold text-slate-200 hover:text-cyan-400 transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1 rounded bg-slate-900 border border-sky-500/20 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                      title="Copy Email Address"
                    >
                      {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-xl bg-slate-950/60 border border-sky-500/15">
                <div className="p-2.5 rounded-lg bg-slate-900 text-sky-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                    Phone Handler
                  </span>
                  <a
                    href={PERSONAL_INFO.phoneUrl}
                    className="text-sm font-mono font-semibold text-slate-200 hover:text-cyan-400 transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-xl bg-slate-950/60 border border-sky-500/15">
                <div className="p-2.5 rounded-lg bg-slate-900 text-cyan-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                    Location
                  </span>
                  <span className="text-sm font-semibold text-slate-200">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-sky-500/15 space-y-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                Professional Channels
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 border border-sky-500/20 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 text-xs font-mono transition-all cursor-pointer"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 border border-sky-500/20 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 text-xs font-mono transition-all cursor-pointer"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-sky-500/20 space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white font-display">Send a Direct Message</h3>
              <p className="text-xs font-mono text-slate-400">
                Messages dispatch directly to Muhammad Moosa Raza.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-cyan-400 mx-auto animate-bounce" />
                <h4 className="text-lg font-bold text-white font-display">Message Transmitted!</h4>
                <p className="text-xs font-mono text-slate-300">
                  Thank you for connecting. Muhammad Moosa Raza will respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-sky-500/20 text-white text-sm font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-sky-500/20 text-white text-sm font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Project / Message Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your project requirements or inquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-sky-500/20 text-white text-sm font-sans focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-mono text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 hover:brightness-110 shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Message</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
