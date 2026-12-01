import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Terminal, Palette, Glasses, Layers } from 'lucide-react';
import { BuildWorld } from './BuildWorld';
import { Project, CursorType } from '../types';
import { usePortfolio } from '../context/PortfolioContext';

// Lazy-load secondary showcase tabs on demand
const DesignWorld = lazy(() =>
  import('./DesignWorld').then((m) => ({ default: m.DesignWorld }))
);
const ARWorld = lazy(() =>
  import('./ARWorld').then((m) => ({ default: m.ARWorld }))
);
const SkillConstellation = lazy(() =>
  import('./SkillConstellation').then((m) => ({ default: m.SkillConstellation }))
);

interface ShowcaseHubProps {
  activeTab?: string;
  onSelectCaseStudy: (project: Project) => void;
  onSetCursor?: (type: CursorType, text?: string) => void;
}

export type ShowcaseTabType = 'build' | 'design' | 'ar' | 'skills';

const TabLoadingFallback: React.FC = () => (
  <div className="py-10 space-y-4 animate-pulse">
    <div className="h-48 rounded-2xl bg-neutral-50" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="h-44 rounded-2xl bg-neutral-50" />
      <div className="h-44 rounded-2xl bg-neutral-50" />
      <div className="h-44 rounded-2xl bg-neutral-50" />
    </div>
  </div>
);

export const ShowcaseHub: React.FC<ShowcaseHubProps> = ({
  activeTab: externalActiveTab,
  onSelectCaseStudy,
  onSetCursor
}) => {
  const { buildProjects } = usePortfolio();
  const [activeTab, setActiveTab] = useState<ShowcaseTabType>('build');

  useEffect(() => {
    if (externalActiveTab && ['build', 'design', 'ar', 'skills'].includes(externalActiveTab)) {
      setActiveTab(externalActiveTab as ShowcaseTabType);
    }
  }, [externalActiveTab]);

  const tabs = [
    {
      id: 'build' as const,
      label: 'Software & Apps',
      icon: Terminal,
      tag: `${buildProjects.length} Builds`
    },
    {
      id: 'design' as const,
      label: 'Brand & Visual Design',
      icon: Palette,
      tag: 'Canva & Affinity'
    },
    {
      id: 'ar' as const,
      label: 'Snapchat AR & 3D',
      icon: Glasses,
      tag: '850K+ Views'
    },
    {
      id: 'skills' as const,
      label: 'Tech Stack & Skills',
      icon: Layers,
      tag: 'Code & Design'
    }
  ];

  return (
    <section id="work" className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto w-full min-w-0 overflow-hidden">
      {/* Editorial Centered Header (Zenrixa-inspired) */}
      <div className="mb-10 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neutral-100 text-[11px] font-medium text-neutral-700">
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-950" />
          <span>Portfolio</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-display font-bold text-neutral-950 tracking-tight">
          Explore My Works
        </h2>

        <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto">
          Switch between software engineering, graphic design, augmented reality lenses, and technical stack.
        </p>

        {/* Clean Editorial Pill Tabs (2x2 Grid on Mobile, Capsule on Desktop) */}
        <div className="flex justify-center pt-2">
          <div className="w-full sm:w-auto p-1.5 rounded-2xl sm:rounded-full bg-neutral-100 border border-neutral-200/80 grid grid-cols-2 sm:inline-flex items-center gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 sm:px-5 py-2.5 sm:py-2 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-semibold flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-neutral-950 text-white shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-950 hover:bg-white/70'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-neutral-500'}`} />
                  <span className="truncate">{tab.label}</span>
                  <span
                    className={`hidden md:inline-block text-[10px] px-2 py-0.5 rounded-full font-mono ${
                      isActive
                        ? 'bg-white/15 text-neutral-200'
                        : 'bg-white text-neutral-500'
                    }`}
                  >
                    {tab.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content Display Area */}
      <div className="w-full min-w-0">
        {activeTab === 'build' && (
          <div id="build">
            <BuildWorld
              onOpenCaseStudy={onSelectCaseStudy}
              onSetCursor={onSetCursor}
            />
          </div>
        )}

        {activeTab === 'design' && (
          <div id="design">
            <Suspense fallback={<TabLoadingFallback />}>
              <DesignWorld onSetCursor={onSetCursor} />
            </Suspense>
          </div>
        )}

        {activeTab === 'ar' && (
          <div id="ar">
            <Suspense fallback={<TabLoadingFallback />}>
              <ARWorld onSetCursor={onSetCursor} />
            </Suspense>
          </div>
        )}

        {activeTab === 'skills' && (
          <div id="skills">
            <Suspense fallback={<TabLoadingFallback />}>
              <SkillConstellation onSetCursor={onSetCursor} />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  );
};
