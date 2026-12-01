import React from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  MapPin,
  Sparkles,
  Rocket,
  Glasses,
  Cpu,
  Briefcase
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { InteractiveStickman } from './InteractiveStickman';

interface HeroProps {
  onExploreWork: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onOpenContact, onOpenResume }) => {
  const { personalInfo: PERSONAL_INFO, buildProjects } = usePortfolio();

  const quickStats = [
    {
      icon: Rocket,
      value: `${buildProjects.length}+ Live`,
      label: 'Shipped Apps',
      tint: 'text-sky-600 bg-sky-500/15'
    },
    {
      icon: Glasses,
      value: '850K+',
      label: 'AR Lens Views',
      tint: 'text-emerald-600 bg-emerald-500/15'
    },
    {
      icon: Cpu,
      value: 'MedVision AI',
      label: 'X-Ray & CT Grad-CAM',
      tint: 'text-indigo-600 bg-indigo-500/15'
    },
    {
      icon: Briefcase,
      value: 'Juni Ghana',
      label: 'FinTech Engineering',
      tint: 'text-amber-600 bg-amber-500/15'
    }
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] pt-28 pb-12 px-4 sm:px-8 max-w-7xl mx-auto flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Punchy typography + 3D Liquid Glass Controls & Impact Cards */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* 3D Liquid Glass Status Capsule */}
          <div className="liquid-glass-pill px-4 py-2 rounded-full flex flex-wrap items-center gap-2 text-xs font-medium text-slate-700 mb-6">
            <span className="flex items-center gap-1.5 text-slate-900 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <MapPin className="w-3.5 h-3.5 text-slate-600" />
              Accra, Ghana
            </span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span>
              Software Engineer at <strong className="text-slate-950 font-semibold">Juni Ghana Limited</strong>
            </span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-emerald-700 font-semibold">Available for Projects</span>
          </div>

          {/* Strong Concise Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-slate-950 tracking-tight leading-[1.06] mb-5">
            Hi, I'm {PERSONAL_INFO.name?.split(' ')[0] || 'Abdul'}.<br />
            <span className="bg-gradient-to-r from-slate-950 via-sky-800 to-emerald-700 bg-clip-text text-transparent">
              I craft intelligent apps
            </span>{' '}
            &amp; creative digital products.
          </h1>

          {/* Crisp, Direct Intro */}
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl mb-8">
            Computer Science &amp; Engineering graduate specializing in React, TypeScript, Python AI, and immersive UI/UX. Currently engineering FinTech solutions at Juni Ghana Limited.
          </p>

          {/* 3D Liquid Glass Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 mb-9">
            <button
              onClick={onExploreWork}
              className="px-6 py-3.5 rounded-full liquid-btn-dark text-white font-semibold text-sm flex items-center gap-2 cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenResume}
              className="px-5 py-3.5 rounded-full liquid-btn-glass text-slate-900 font-semibold text-sm flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-sky-600" />
              <span>View Resume</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenContact}
              className="px-5 py-3.5 rounded-full liquid-btn-glass text-slate-700 hover:text-slate-950 font-semibold text-sm cursor-pointer"
            >
              Get in Touch
            </button>
          </div>

          {/* Visual Impact Snapshot Grid (4 Glass Mini-Cards) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
            {quickStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="liquid-glass-card liquid-glass-card-hover rounded-2xl p-3.5 flex flex-col gap-2"
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${stat.tint}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-display font-bold text-sm text-slate-950 block leading-tight">
                      {stat.value}
                    </span>
                    <span className="text-[11px] text-slate-600 block mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Interactive Stickman in 3D Liquid Glass Stage */}
        <div className="lg:col-span-5 flex justify-center">
          <InteractiveStickman variant="hero" />
        </div>
      </div>
    </section>
  );
};
