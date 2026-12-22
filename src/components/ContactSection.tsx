import React, { useState } from 'react';
import {
  Mail,
  Send,
  MessageSquare,
  Linkedin,
  Github,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  Glasses
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface ContactSectionProps {
  initialServiceInterest?: string;
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialServiceInterest = '',
  onOpenResume
}) => {
  const { personalInfo: PERSONAL_INFO, addContactMessage } = usePortfolio();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: initialServiceInterest || 'Full-Stack Web App',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message || isSending) return;

    setIsSending(true);
    addContactMessage({
      name: formData.name,
      email: formData.email,
      projectType: formData.projectType,
      message: formData.message
    });

    try {
      await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PERSONAL_INFO.email)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          projectType: formData.projectType,
          message: formData.message,
          _subject: `Portfolio Inquiry: ${formData.projectType} from ${formData.name}`
        })
      });
    } catch {
      // Message is already saved in PortfolioContext; fallback mailto link is offered below
    } finally {
      setIsSending(false);
      setIsSubmitted(true);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-12 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="rounded-3xl editorial-dark-card text-white p-5 sm:p-10 lg:p-12 relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Links & Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider block mb-2">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight">
                Let's discuss your next project.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
              Have an engineering opportunity, digital product, or creative campaign in mind? Reach out directly via WhatsApp, email, or through the inquiry form.
            </p>

            {/* Direct Email Box */}
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-between gap-3 max-w-md">
              <div className="flex items-center gap-3 truncate">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] text-slate-300 block uppercase font-medium">
                    Direct Email
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-white truncate block">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Contact Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={PERSONAL_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-emerald-500/85 hover:bg-emerald-500 border border-emerald-300/30 text-white text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Direct</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Project%20Inquiry`}
                className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Email Client</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-slate-200 hover:text-white transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Glass Form */}
          <div className="lg:col-span-6 bg-white/10 backdrop-blur-md border border-white/15 p-4 sm:p-8 rounded-2xl sm:rounded-3xl">
            {isSubmitted ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-white">
                  Message Transmitted
                </h3>
                <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed">
                  Thank you, {formData.name}. Your note has been sent to {PERSONAL_INFO.email} and logged in the portfolio inbox.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', projectType: 'Full-Stack Web App', message: '' });
                    }}
                    className="px-4 py-2 rounded-xl bg-white text-neutral-900 font-medium text-xs hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(`Portfolio Inquiry: ${formData.projectType}`)}&body=${encodeURIComponent(`Hi Abdul,\n\n${formData.message}\n\nBest,\n${formData.name} (${formData.email})`)}`}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs transition-colors"
                  >
                    Open in Email App
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Samuel Mensah"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-sky-400/60 transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. samuel@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-sky-400/60 transition-all"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">
                    Focus / Discipline
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-slate-900/90 border border-white/15 text-white text-xs focus:outline-none focus:ring-2 focus:ring-sky-400/60 transition-all"
                  >
                    <option value="Full-Stack Web App">Software Engineering (React, TS, Python)</option>
                    <option value="Event Flyer / Branding">Graphic Design & Marketing Collateral</option>
                    <option value="Snapchat Lens / AR">Snapchat Lens Studio AR</option>
                    <option value="Consulting / General">General Inquiry / Full-Time Role</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-300 block mb-1.5">
                    Project Overview or Note
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Briefly describe what you are looking to build or achieve..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 text-white placeholder:text-slate-400 text-xs focus:outline-none focus:ring-2 focus:ring-sky-400/60 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3 rounded-full bg-white hover:bg-neutral-200 disabled:opacity-60 text-neutral-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSending ? 'Sending Inquiry...' : 'Transmit Inquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
