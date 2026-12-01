import React, { useState, useEffect } from 'react';
import { Briefcase, Compass, Menu, X } from 'lucide-react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accraTime, setAccraTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      setAccraTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Africa/Accra',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }).format(new Date())
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Home', isTab: false },
    { id: 'build', label: 'Projects', isTab: true },
    { id: 'design', label: 'Design', isTab: true },
    { id: 'ar', label: 'AR & 3D', isTab: true },
    { id: 'skills', label: 'Skills', isTab: true },
    { id: 'about', label: 'Career', isTab: false },
    { id: 'contact', label: 'Contact', isTab: false }
  ];

  const isLinkActive = (link: (typeof navLinks)[number]) => {
    if (link.isTab) {
      return activeSection === 'work' && activeShowcaseTab === link.id;
    }
    return activeSection === link.id;
  };

  return (
    <header className="print:hidden fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-3 sm:py-4 bg-white/80 backdrop-blur-md border-b border-neutral-200/60">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Minimal Editorial Brand Mark */}
        <a href="#hero" className="flex items-center gap-2.5 text-left shrink-0 group">
          <div className="w-7 h-7 rounded-full bg-neutral-950 text-white flex items-center justify-center font-display font-bold text-[11px] tracking-wider">
            AQ
          </div>
          <span className="font-display font-bold text-sm tracking-tight text-neutral-950">
            {personalInfo.name?.split(' ')[0] || 'Abdul-Qabid'}
          </span>
        </a>

        {/* Center: Clean Editorial Text Links */}
        {!isRecruiterMode && (
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-xs font-medium text-neutral-500"
          >
            {navLinks.map((link) => {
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
                  className={`relative py-1 transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'text-neutral-950 font-semibold' : 'hover:text-neutral-950'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-neutral-950" />
                  )}
                </a>
              );
            })}
          </nav>
        )}

        {/* Right: Accra Timezone + Recruiter Toggle + Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden xl:flex flex-col items-end text-[10px] leading-tight text-neutral-500 pr-2 border-r border-neutral-200">
            <span className="uppercase tracking-wider text-neutral-400">Accra, GH</span>
            <span className="font-mono font-medium text-neutral-800">{accraTime || 'GMT'}</span>
          </div>

          <button
            id="navbar-recruiter-mode-btn"
            onClick={onToggleRecruiterMode}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              isRecruiterMode
                ? 'bg-neutral-950 text-white hover:bg-neutral-800'
                : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-900'
            }`}
          >
            {isRecruiterMode ? (
              <>
                <Compass className="w-3.5 h-3.5" />
                <span>Standard View</span>
              </>
            ) : (
              <>
                <Briefcase className="w-3.5 h-3.5 text-neutral-600" />
                <span>Recruiter View</span>
              </>
            )}
          </button>

          {!isRecruiterMode && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-900 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && !isRecruiterMode && (
        <div className="lg:hidden mt-3 p-3 rounded-2xl bg-white/95 backdrop-blur-xl border border-neutral-200/80 shadow-lg grid grid-cols-2 gap-2">
          {navLinks.map((link) => {
            const active = isLinkActive(link);
            return (
              <a
                key={link.id}
                href={`#${link.isTab ? 'work' : link.id}`}
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (link.isTab && onSelectTab) {
                    onSelectTab(link.id as 'build' | 'design' | 'ar' | 'skills');
                  }
                }}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-center transition-colors ${
                  active
                    ? 'bg-neutral-950 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};
