import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Clapperboard,
  Activity,
  Gamepad2,
  Ticket,
  ShoppingBag,
  GraduationCap,
  Music2,
  Terminal
} from 'lucide-react';
import { Project } from '../types';
import { usePortfolio } from '../context/PortfolioContext';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (project: Project) => void;
  onExploreAll?: () => void;
}

const getProjectIcon = (id: string) => {
  switch (id) {
    case 'proof2pay':
      return ShieldCheck;
    case 'qab-studio':
      return Clapperboard;
    case 'medvision':
      return Activity;
    case 'wonkyendi':
      return Gamepad2;
    case 'ugogo':
    case 'yugogoo-platform':
      return Ticket;
    case 'grandiose-glam':
      return ShoppingBag;
    case 'student-record-system':
      return GraduationCap;
    case 'music-player-app':
      return Music2;
    default:
      return Terminal;
  }
};

const getProjectFaviconUrl = (id: string, cleanDomain: string) => {
  switch (id) {
    case 'proof2pay':
      return 'https://proof2pay.vercel.app/favicon.png';
    case 'qab-studio':
      return 'https://qab-studio-sage.vercel.app/logo.png?v=12';
    case 'medvision':
      return 'https://medvision1.vercel.app/favicon.png';
    case 'ugogo':
    case 'yugogoo-platform':
      return 'https://ugogo.vercel.app/yugogoo-icon.png';
    case 'grandiose-glam':
      return 'https://grandioseglam.vercel.app/logo-192.png';
    default:
      return cleanDomain
        ? `https://www.google.com/s2/favicons?domain=${cleanDomain}&sz=256`
        : '';
  }
};

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onSelectCaseStudy,
  onExploreAll
}) => {
  const { buildProjects } = usePortfolio();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [faviconError, setFaviconError] = useState(false);

  const total = buildProjects.length;
  const activeProject = total ? buildProjects[activeIndex % total] : undefined;

  useEffect(() => {
    setFaviconError(false);
  }, [activeProject?.id]);

  // Auto-advance carousel in a slide motion, pausing while hovered
  useEffect(() => {
    if (total <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [total, isPaused]);

  if (!total || !activeProject) return null;

  const prevProject = buildProjects[(activeIndex - 1 + total) % total];
  const nextProject = buildProjects[(activeIndex + 1) % total];

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelectIndex = (idx: number) => {
    const current = activeIndex % total;
    if (idx === current) return;
    setDirection(idx > current ? 1 : -1);
    setActiveIndex(idx);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir >= 0 ? 72 : -72,
      opacity: 0,
      scale: 0.985
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (dir: number) => ({
      x: dir >= 0 ? -72 : 72,
      opacity: 0,
      scale: 0.985
    })
  };

  const cleanDomain = activeProject.liveUrl
    ? activeProject.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : '';
  const faviconUrl = getProjectFaviconUrl(activeProject.id, cleanDomain);

  const ProjectIcon = getProjectIcon(activeProject.id);

  const getVisualGradient = (id: string) => {
    switch (id) {
      case 'proof2pay':
        return 'from-[#161A14] via-[#111310] to-[#080908]';
      case 'qab-studio':
        return 'from-[#1A1822] via-[#121118] to-[#09090B]';
      case 'medvision':
        return 'from-[#141A20] via-[#101317] to-[#08090B]';
      case 'wonkyendi':
        return 'from-[#121D18] via-[#0F1512] to-[#080A09]';
      default:
        return 'from-[#1E2024] via-[#141518] to-[#090A0B]';
    }
  };

  const getAccentGlow = (id: string) => {
    switch (id) {
      case 'proof2pay':
        return 'rgba(132, 204, 22, 0.22)';
      case 'qab-studio':
        return 'rgba(167, 139, 250, 0.22)';
      case 'medvision':
        return 'rgba(56, 189, 248, 0.2)';
      case 'wonkyendi':
        return 'rgba(52, 211, 153, 0.22)';
      default:
        return 'rgba(255, 255, 255, 0.14)';
    }
  };

  return (
    <section
      id="case-studies"
      className="py-14 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0 overflow-hidden"
    >
      {/* Top Pill + Centered Title */}
      <div className="text-center space-y-3 mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-100 border border-neutral-200/70 text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-600">
          <span>005</span>
          <span className="w-1 h-1 rounded-full bg-neutral-900" />
          <span>Case Studies</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-display font-bold text-neutral-950 tracking-tight">
          What I&apos;ve Built
        </h2>
      </div>

      {/* Layered Carousel Stage */}
      <div
        className="relative max-w-5xl mx-auto flex items-center justify-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left Peeking Card (Desktop) */}
        {total > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Previous case study: ${prevProject.title}`}
            className="hidden lg:flex absolute -left-8 xl:-left-14 w-64 h-64 rounded-[28px] bg-[#F7F7F8] border border-neutral-200/60 p-6 flex-col justify-between text-left opacity-55 scale-90 hover:opacity-75 transition-all cursor-pointer select-none overflow-hidden"
          >
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                {prevProject.role || 'Case Study'}
              </span>
              <p className="text-base font-display font-bold text-neutral-700 line-clamp-2">
                {prevProject.title}
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-neutral-500">
              {prevProject.metrics?.[0] && (
                <div>
                  <span className="font-bold text-neutral-700 block">
                    {prevProject.metrics[0].value}
                  </span>
                  <span className="text-[10px]">{prevProject.metrics[0].label}</span>
                </div>
              )}
            </div>
          </button>
        )}

        {/* Right Peeking Card (Desktop) */}
        {total > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Next case study: ${nextProject.title}`}
            className="hidden lg:flex absolute -right-8 xl:-right-14 w-64 h-64 rounded-[28px] bg-[#F7F7F8] border border-neutral-200/60 p-6 flex-col justify-between text-left opacity-55 scale-90 hover:opacity-75 transition-all cursor-pointer select-none overflow-hidden"
          >
            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                {nextProject.role || 'Case Study'}
              </span>
              <p className="text-base font-display font-bold text-neutral-700 line-clamp-2">
                {nextProject.title}
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs text-neutral-500">
              {nextProject.metrics?.[0] && (
                <div>
                  <span className="font-bold text-neutral-700 block">
                    {nextProject.metrics[0].value}
                  </span>
                  <span className="text-[10px]">
                    {nextProject.metrics[0].label}
                  </span>
                </div>
              )}
            </div>
          </button>
        )}

        {/* Left Circular Black Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous case study"
          className="absolute left-1 sm:left-3 lg:-left-5 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Main Active Case Study Card */}
        <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-[28px] sm:rounded-[34px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeProject.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[28px] sm:rounded-[34px] bg-[#F7F7F8] border border-neutral-200/80 p-3 sm:p-4 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.12)] grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 items-stretch"
            >
              {/* Left Sculptural Web Icon Tile */}
              <div
                onClick={() => onSelectCaseStudy(activeProject)}
                className={`md:col-span-5 relative min-h-[240px] sm:min-h-[300px] rounded-[22px] sm:rounded-[28px] bg-gradient-to-br ${getVisualGradient(
                  activeProject.id
                )} overflow-hidden flex flex-col justify-between p-5 text-white cursor-pointer group`}
              >
                {/* Soft Top-Left Specular Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -left-12 w-48 h-48 rounded-full blur-2xl"
                  style={{ background: getAccentGlow(activeProject.id) }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_55%)]"
                />

                {/* Top Row: Index + Live Link Icon */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400">
                    {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                  </span>
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${activeProject.title} live`}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                {/* Center: Sculptural App / Web Favicon Emblem */}
                <div className="relative z-10 my-auto py-4 flex items-center justify-center">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[28px] bg-gradient-to-b from-white/14 to-white/[0.04] border border-white/15 shadow-[0_22px_45px_rgba(0,0,0,0.5)] flex items-center justify-center p-5 group-hover:scale-105 transition-transform duration-300">
                    {faviconUrl && !faviconError ? (
                      <img
                        src={faviconUrl}
                        alt={`${activeProject.title} web icon`}
                        onLoad={(e) => {
                          if (e.currentTarget.naturalWidth <= 16) {
                            setFaviconError(true);
                          }
                        }}
                        onError={() => setFaviconError(true)}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
                      />
                    ) : (
                      <ProjectIcon className="w-14 h-14 sm:w-16 sm:h-16 text-white/90 stroke-[1.6]" />
                    )}
                  </div>
                </div>

                {/* Bottom Domain / Tech Strip */}
                <div className="relative z-10 flex items-center justify-between gap-2 text-[10px] font-mono text-neutral-400">
                  <span className="truncate">
                    {cleanDomain || activeProject.technologies.slice(0, 3).join(' · ')}
                  </span>
                  <span className="text-white/90 shrink-0 group-hover:translate-x-0.5 transition-transform">
                    Inspect →
                  </span>
                </div>
              </div>

              {/* Right Content Area */}
              <div className="md:col-span-7 py-2 sm:py-4 pr-2 sm:pr-5 pl-2 md:pl-0 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  {/* Brand / Web Icon Mark + Role */}
                  <div className="flex items-center gap-2 text-xs font-display font-bold tracking-tight text-neutral-900">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-neutral-950 text-white shrink-0 overflow-hidden">
                      {faviconUrl && !faviconError ? (
                        <img
                          src={faviconUrl}
                          alt=""
                          className="w-4 h-4 rounded-sm object-contain"
                        />
                      ) : (
                        <ProjectIcon className="w-3.5 h-3.5" />
                      )}
                    </span>
                    <span className="uppercase tracking-wider text-[11px] text-neutral-700">
                      {activeProject.role || 'Featured Build'}
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-neutral-950 leading-snug tracking-tight">
                    {activeProject.title} — {activeProject.subtitle.split('·')[0].trim()}
                  </h3>

                  {/* Concise Description */}
                  <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed line-clamp-2">
                    {activeProject.tagline}
                  </p>

                  {/* Read More Link */}
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(activeProject)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-950 hover:text-neutral-700 transition-colors cursor-pointer pt-1 group"
                  >
                    <span className="underline underline-offset-4 decoration-neutral-400 group-hover:decoration-neutral-950">
                      Read More
                    </span>
                    <span className="w-5 h-5 rounded-full bg-neutral-200/80 group-hover:bg-neutral-950 group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                </div>

                {/* 3-Column Metrics Row */}
                {activeProject.metrics && activeProject.metrics.length > 0 && (
                  <div className="pt-4 border-t border-neutral-200/70 grid grid-cols-3 gap-3 sm:gap-5">
                    {activeProject.metrics.slice(0, 3).map((metric, idx) => (
                      <div key={idx} className="min-w-0">
                        <div className="text-base sm:text-xl font-display font-bold text-neutral-950 tracking-tight truncate">
                          {metric.value}
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-neutral-500 truncate mt-0.5">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Circular Black Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next case study"
          className="absolute right-1 sm:right-3 lg:-right-5 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="mt-7 flex items-center justify-center gap-2">
        {buildProjects.map((proj, idx) => {
          const isActive = idx === activeIndex % total;
          return (
            <button
              key={proj.id}
              type="button"
              onClick={() => handleSelectIndex(idx)}
              aria-label={`View ${proj.title} case study`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                isActive
                  ? 'w-6 bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900'
                  : 'w-1.5 bg-neutral-300 hover:bg-neutral-400'
              }`}
            />
          );
        })}
      </div>

      {/* Bottom Dark Pill CTA */}
      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => {
            if (onExploreAll) {
              onExploreAll();
            } else {
              onSelectCaseStudy(activeProject);
            }
          }}
          className="px-6 py-3 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold tracking-tight shadow-[0_14px_30px_-10px_rgba(0,0,0,0.55)] transition-all hover:scale-[1.02] cursor-pointer"
        >
          Explore all Case Studies
        </button>
      </div>
    </section>
  );
};
