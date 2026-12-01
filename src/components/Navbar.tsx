import React from 'react';
import {
  Briefcase,
  Compass,
  ArrowUpRight,
  Home,
  Terminal,
  Palette,
  Glasses,
  Layers,
  GraduationCap,
  Mail
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface NavbarProps {
  isRecruiterMode: boolean;
  onToggleRecruiterMode: () => void;
  onOpenResume: () => void;
  activeSection: string;
  activeShowcaseTab?: 'build' | 'design' | 'ar' | 'skills';
  onSelectTab?: (tab: 'build' | 'design' | 'ar' | 'skills') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isRecruiterMode,
  onToggleRecruiterMode,
  activeSection,
  activeShowcaseTab = 'build',
  onSelectTab
}) => {
  const { personalInfo } = usePortfolio();

  const navLinks = [
    { id: 'hero', label: 'Home', icon: Home, isTab: false },
    { id: 'build', label: 'Projects', icon: Terminal, isTab: true },
    { id: 'design', label: 'Design', icon: Palette, isTab: true },
    { id: 'ar', label: 'AR & 3D', icon: Glasses, isTab: true },
    { id: 'skills', label: 'Skills', icon: Layers, isTab: true },
    { id: 'about', label: 'Career', icon: GraduationCap, isTab: false },
    { id: 'contact', label: 'Contact', icon: Mail, isTab: false }
  ];

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (link.isTab) {
      return activeSection === 'work' && activeShowcaseTab === link.id;
    }
    return activeSection === link.id;
  };

  return (
    <>
      <header className="print:hidden fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3.5 transition-all duration-300 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Brand Zone: 3D Glass Badge */}
          <a
            href="#hero"
            className="pointer-events-auto liquid-glass-card px-3 py-2 rounded-2xl flex items-center gap-2.5 group text-left shrink-0"
          >
            <div className="w-8 h-8 rounded-xl liquid-btn-dark flex items-center justify-center font-display font-bold text-xs tracking-wider">
              AQ
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-xs sm:text-sm tracking-tight text-slate-900 block leading-tight">
                {personalInfo.name || 'Abdul-Qabid Siaka'}
              </span>
              <span className="text-[10px] text-slate-600 block leading-none mt-0.5">
                Software Engineer · Accra
              </span>
            </div>
          </a>

          {/* Center Desktop 3D Liquid Glass Capsule Navigation (Reference-inspired) */}
          {!isRecruiterMode && (
            <nav
              aria-label="Primary Navigation"
              className="pointer-events-auto hidden lg:flex items-center gap-1 p-1.5 rounded-full liquid-glass-pill"
            >
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isLinkActive(link);
                return (
                  <a
                    key={link.id}
                    href={`#${link.isTab ? 'work' : link.id}`}
                    onClick={() => {
                      if (link.isTab && onSelectTab) {
                        onSelectTab(link.id as 'build' | 'design' | 'ar' | 'skills');
                      }
                    }}
                    className={`relative z-10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'liquid-glass-pill-active text-white'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-white/40'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-slate-600'}`} />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>
          )}

          {/* Right Actions: 3D Glass Recruiter Toggle & Contact Pill */}
          <div className="pointer-events-auto flex items-center gap-2 shrink-0">
            <button
              id="navbar-recruiter-mode-btn"
              onClick={onToggleRecruiterMode}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                isRecruiterMode
                  ? 'liquid-btn-dark text-white'
                  : 'liquid-btn-glass text-slate-800'
              }`}
            >
              {isRecruiterMode ? (
                <>
                  <Compass className="w-3.5 h-3.5" />
                  <span>Standard View</span>
                </>
              ) : (
                <>
                  <Briefcase className="w-3.5 h-3.5 text-slate-700" />
                  <span>Recruiter View</span>
                </>
              )}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex px-4 py-2 rounded-full liquid-btn-dark text-white text-xs font-semibold items-center gap-1.5 cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Floating Bottom 3D Liquid Glass Dock */}
      {!isRecruiterMode && (
        <nav
          aria-label="Mobile Navigation"
          className="print:hidden lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[94vw] p-1.5 rounded-full liquid-glass-pill flex items-center gap-1"
        >
          {navLinks
            .filter((l) => ['hero', 'build', 'design', 'ar', 'contact'].includes(l.id))
            .map((link) => {
              const Icon = link.icon;
              const active = isLinkActive(link);
              return (
                <a
                  key={link.id}
                  href={`#${link.isTab ? 'work' : link.id}`}
                  onClick={() => {
                    if (link.isTab && onSelectTab) {
                      onSelectTab(link.id as 'build' | 'design' | 'ar' | 'skills');
                    }
                  }}
                  className={`relative z-10 px-3 py-2 rounded-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-all duration-200 cursor-pointer min-w-[54px] ${
                    active
                      ? 'liquid-glass-pill-active text-white'
                      : 'text-slate-700 hover:bg-white/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-700'}`} />
                  <span>{link.label}</span>
                </a>
              );
            })}
        </nav>
      )}
    </>
  );
};
