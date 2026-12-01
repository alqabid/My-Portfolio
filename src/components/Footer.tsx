import React, { useState, useEffect } from 'react';
import { ArrowUp, Github, Linkedin, MessageSquare, Mail, Glasses } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const GhanaClock: React.FC = () => {
  const [ghanaTime, setGhanaTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setGhanaTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Africa/Accra',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(now)
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return <span className="text-neutral-700 font-medium">{ghanaTime || 'GMT'}</span>;
};

export const Footer: React.FC = () => {
  const {
    personalInfo: PERSONAL_INFO,
    isAdminLoggedIn,
    setIsAdminPortalOpen,
    setIsAdminLoginModalOpen
  } = usePortfolio();

  const handleOpenAdmin = () => {
    if (isAdminLoggedIn) {
      setIsAdminPortalOpen(true);
    } else {
      setIsAdminLoginModalOpen(true);
    }
  };

  useEffect(() => {
    // Secret keyboard shortcut: Ctrl+Shift+A or Cmd+Shift+A
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        handleOpenAdmin();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Stealth URL param check: ?admin=true or #admin
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('admin') === 'true' || urlParams.get('portal') === 'true' || window.location.hash === '#admin') {
      handleOpenAdmin();
    }

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAdminLoggedIn]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="print:hidden relative z-10 pb-24 lg:pb-10 pt-6 px-4 sm:px-8 select-none">
      <div className="max-w-7xl mx-auto liquid-glass-card rounded-3xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Quiet Details */}
        <div className="space-y-1 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-sm">
            <span className="font-display font-bold text-slate-950">
              {PERSONAL_INFO.name}
            </span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-xs text-slate-600">
              {PERSONAL_INFO.location}
            </span>
          </div>
          <p className="text-xs text-slate-600">
            {PERSONAL_INFO.titles}
          </p>
          <p className="text-[11px] text-slate-500">
            Accra, Ghana · Local Time: <GhanaClock />
          </p>
        </div>

        {/* Social Links Bar (3D Liquid Glass Buttons) */}
        <div className="flex items-center justify-center gap-2">
          {PERSONAL_INFO.github && (
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full liquid-btn-glass text-slate-700 hover:text-slate-950 flex items-center justify-center"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
          )}

          {PERSONAL_INFO.linkedin && (
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full liquid-btn-glass text-slate-700 hover:text-slate-950 flex items-center justify-center"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          )}

          {PERSONAL_INFO.whatsapp && (
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full liquid-btn-glass text-slate-700 hover:text-slate-950 flex items-center justify-center"
              title="WhatsApp Direct"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          )}

          {PERSONAL_INFO.email && (
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="w-9 h-9 rounded-full liquid-btn-glass text-slate-700 hover:text-slate-950 flex items-center justify-center"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          )}

          <button
            onClick={scrollToTop}
            className="w-9 h-9 rounded-full liquid-btn-dark text-white flex items-center justify-center cursor-pointer ml-2"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
