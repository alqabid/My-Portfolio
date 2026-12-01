import React, { useState, useEffect, useMemo, useCallback, useRef, memo } from 'react';
import {
  ExternalLink,
  Github,
  ArrowRight,
  Activity,
  RefreshCw,
  Gamepad2,
  Globe,
  Monitor,
  Play,
  SkipForward,
  ArrowUpDown,
  Search,
  UserCheck,
  CheckCircle2
} from 'lucide-react';
import { Project, CursorType } from '../types';
import { usePortfolio } from '../context/PortfolioContext';
import { WebsitePreview } from './WebsitePreview';

interface BuildWorldProps {
  onOpenCaseStudy: (project: Project) => void;
  onSetCursor?: (type: CursorType, text?: string) => void;
}

interface HealthCheckResult {
  status: 'checking' | 'online' | 'unreachable';
  latencyMs?: number;
}

// Interactive mini desktop UI preview for Java Student Record Management
const StudentRecordsMiniUI: React.FC = memo(() => {
  const [query, setQuery] = useState('');
  const records = [
    { id: 'CS-26-014', name: 'K. Mensah', gpa: '3.82', status: 'Active' },
    { id: 'CS-26-029', name: 'A. Osei', gpa: '3.65', status: 'Active' },
    { id: 'CS-26-041', name: 'E. Boateng', gpa: '3.91', status: 'Honors' }
  ];
  const filtered = records.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.id.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="w-full rounded-xl bg-[#111111] overflow-hidden flex flex-col" style={{ contain: 'layout paint style' }}>
      <div className="bg-[#1C1C1C] px-2.5 py-1.5 flex items-center justify-between text-[10px] font-mono text-neutral-300">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
          <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
          <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
        </div>
        <span className="truncate text-neutral-400">StudentRecords.jar — Java SE</span>
        <span className="text-emerald-400">OOP</span>
      </div>
      <div className="h-48 bg-white p-3 flex flex-col justify-between text-neutral-900">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-neutral-100">
            <Search className="w-3 h-3 text-neutral-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student ID or name..."
              className="w-full bg-transparent text-[10px] text-neutral-800 placeholder:text-neutral-400 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            {filtered.map((rec) => (
              <div
                key={rec.id}
                className="px-2 py-1.5 rounded-lg bg-neutral-50 flex items-center justify-between text-[10px]"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <UserCheck className="w-3 h-3 text-neutral-700 shrink-0" />
                  <span className="font-mono text-neutral-500">{rec.id}</span>
                  <span className="font-semibold text-neutral-900 truncate">{rec.name}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono font-semibold text-neutral-900">{rec.gpa}</span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[9px] font-medium">
                    {rec.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-neutral-400 pt-1">
          <span>Validated Records: {filtered.length}</span>
          <span>Encapsulated Storage</span>
        </div>
      </div>
    </div>
  );
});

StudentRecordsMiniUI.displayName = 'StudentRecordsMiniUI';

// Interactive mini desktop UI preview for C# Queue ADT Music Player
const MusicPlayerMiniUI: React.FC = memo(() => {
  const [tracks, setTracks] = useState([
    { title: 'Accra Midnight', duration: '3:42' },
    { title: 'Focus Flow', duration: '2:58' },
    { title: 'Signal Wave', duration: '4:11' }
  ]);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleNext = () => {
    setTracks((prev) => [...prev.slice(1), prev[0]]);
  };

  const handleBubbleSort = () => {
    setTracks((prev) => [...prev].sort((a, b) => a.title.localeCompare(b.title)));
  };

  return (
    <div className="w-full rounded-xl bg-[#111111] overflow-hidden flex flex-col" style={{ contain: 'layout paint style' }}>
      <div className="bg-[#1C1C1C] px-2.5 py-1.5 flex items-center justify-between text-[10px] font-mono text-neutral-300">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
          <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
          <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
        </div>
        <span className="truncate text-neutral-400">QueuePlayer.exe — C# .NET</span>
        <span className="text-emerald-400">FIFO</span>
      </div>
      <div className="h-48 bg-neutral-950 p-3 flex flex-col justify-between text-white">
        <div className="space-y-2">
          <div className="p-2 rounded-lg bg-neutral-900 flex items-center justify-between">
            <div className="min-w-0">
              <span className="text-[9px] font-mono text-emerald-400 block">NOW PLAYING (HEAD)</span>
              <span className="text-xs font-semibold truncate block">{tracks[0].title}</span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="p-1.5 rounded-lg bg-white text-neutral-950 hover:bg-neutral-200 cursor-pointer"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                <Play className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white cursor-pointer"
                title="Dequeue & Next Track"
              >
                <SkipForward className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={handleBubbleSort}
                className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white cursor-pointer"
                title="Bubble Sort Queue"
              >
                <ArrowUpDown className="w-3 h-3" />
              </button>
            </div>
          </div>

          <div className="space-y-1">
            {tracks.slice(1).map((t, idx) => (
              <div
                key={t.title}
                className="px-2 py-1 rounded bg-neutral-900/70 flex items-center justify-between text-[10px] text-neutral-300"
              >
                <span className="truncate">
                  <span className="font-mono text-neutral-500 mr-1.5">#{idx + 2}</span>
                  {t.title}
                </span>
                <span className="font-mono text-neutral-500">{t.duration}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-mono text-neutral-500">
          <span>ADT: Queue ({tracks.length} items)</span>
          <span>{isPlaying ? 'PLAYING' : 'PAUSED'}</span>
        </div>
      </div>
    </div>
  );
});

MusicPlayerMiniUI.displayName = 'MusicPlayerMiniUI';

interface MiniCardPreviewProps {
  project: Project;
  health?: HealthCheckResult;
  staggerIndex: number;
  onSelectLive: (id: string) => void;
}

const MiniCardPreview: React.FC<MiniCardPreviewProps> = memo(({
  project,
  health,
  onSelectLive
}) => {
  const [reloadKey, setReloadKey] = useState(0);
  const [providerIndex, setProviderIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!project.liveUrl) {
    if (project.id === 'student-records') {
      return <StudentRecordsMiniUI />;
    }
    if (project.id === 'music-player-app') {
      return <MusicPlayerMiniUI />;
    }
    return null;
  }

  const cleanDomain = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const snapshotProviders = [
    `https://api.microlink.io?url=${encodeURIComponent(project.liveUrl)}&screenshot=true&meta=false&embed=screenshot.url`,
    `https://image.thum.io/get/width/960/crop/600/noanimate/${project.liveUrl}`
  ];
  const hasExhaustedProviders = providerIndex >= snapshotProviders.length;
  const currentScreenshotUrl = !hasExhaustedProviders ? snapshotProviders[providerIndex] : '';

  return (
    <div
      className="w-full rounded-2xl liquid-glass-dark overflow-hidden flex flex-col"
      style={{ contain: 'layout paint style' }}
    >
      {/* Mini Glass Browser Chrome */}
      <div className="bg-slate-900/75 px-2.5 py-1.5 flex items-center justify-between gap-2 select-none border-b border-white/10">
        <div className="flex items-center gap-1 shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
          <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
          <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
        </div>

        <div className="flex-1 min-w-0 px-2 py-0.5 rounded-full bg-white/10 flex items-center justify-between gap-1.5">
          <span className="text-[10px] font-mono text-slate-200 truncate">
            {cleanDomain}
          </span>
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
              health?.status === 'online'
                ? 'bg-emerald-400'
                : health?.status === 'unreachable'
                ? 'bg-amber-400'
                : 'bg-slate-400'
            }`}
          />
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setProviderIndex(0);
              setImageLoaded(false);
              setReloadKey((k) => k + 1);
            }}
            className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            title="Refresh snapshot preview"
          >
            <RefreshCw className="w-2.5 h-2.5" />
          </button>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/15 transition-colors"
            title={`Open ${project.title}`}
          >
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>
      </div>

      {/* Static Snapshot Preview Viewport */}
      <div
        onClick={() => onSelectLive(project.id)}
        className="relative w-full h-48 bg-slate-950 overflow-hidden group cursor-pointer"
      >
        {!hasExhaustedProviders ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-slate-950 text-slate-400 z-10 pointer-events-none">
                <div className="w-4 h-4 rounded-full border-2 border-slate-700 border-t-sky-400 animate-spin" />
                <span className="text-[10px] font-mono">{cleanDomain}</span>
              </div>
            )}
            <img
              key={`${reloadKey}-${providerIndex}`}
              src={currentScreenshotUrl}
              alt={`${project.title} preview`}
              loading="lazy"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
              onError={() => {
                setImageLoaded(false);
                setProviderIndex((prev) => prev + 1);
              }}
              className={`w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/60">
            <Globe className="w-6 h-6 text-sky-300 mb-2" />
            <span className="text-xs font-display font-bold text-white">{project.title}</span>
            <span className="text-[10px] font-mono text-slate-400 truncate max-w-full mt-0.5">
              {cleanDomain}
            </span>
          </div>
        )}

        {/* Bottom Soft Frosted Overlay + White Pill Button */}
        <div className="absolute inset-x-0 bottom-0 z-20 pt-10 pb-3 px-3.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-between gap-2">
          <span className="text-[10px] font-mono text-emerald-300 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            {health?.status === 'online' && health.latencyMs
              ? `Preview · ${health.latencyMs}ms`
              : 'Link Preview'}
          </span>
          <span className="text-[11px] font-semibold text-neutral-950 bg-white group-hover:bg-neutral-100 px-3 py-1 rounded-full shadow-md transition-colors">
            + Expand
          </span>
        </div>
      </div>
    </div>
  );
});

MiniCardPreview.displayName = 'MiniCardPreview';

export const BuildWorld: React.FC<BuildWorldProps> = ({ onOpenCaseStudy }) => {
  const { buildProjects: BUILD_PROJECTS } = usePortfolio();

  // Ensure MedVision appears first, followed by Wonkyendi and the rest
  const orderedProjects = useMemo(() => {
    const medvision = BUILD_PROJECTS.find((p) => p.id === 'medvision');
    const others = BUILD_PROJECTS.filter((p) => p.id !== 'medvision');
    return medvision ? [medvision, ...others] : BUILD_PROJECTS;
  }, [BUILD_PROJECTS]);

  const liveProjects = useMemo(
    () => orderedProjects.filter((p) => Boolean(p.liveUrl)),
    [orderedProjects]
  );

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    liveProjects[0]?.id || 'medvision'
  );
  const [healthMap, setHealthMap] = useState<Record<string, HealthCheckResult>>({});
  const [isCheckingAll, setIsCheckingAll] = useState(false);

  useEffect(() => {
    if (liveProjects.length > 0 && !liveProjects.some((p) => p.id === selectedProjectId)) {
      setSelectedProjectId(liveProjects[0].id);
    }
  }, [liveProjects, selectedProjectId]);

  const activeProject =
    liveProjects.find((p) => p.id === selectedProjectId) ||
    liveProjects[0] ||
    orderedProjects[0];

  const probeProject = useCallback(async (project: Project) => {
    if (!project.liveUrl) return;

    const start = performance.now();
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 6000);

    try {
      await fetch(project.liveUrl, {
        method: 'GET',
        mode: 'no-cors',
        cache: 'no-store',
        signal: controller.signal
      });
      const elapsed = Math.max(1, Math.round(performance.now() - start));
      return { id: project.id, result: { status: 'online' as const, latencyMs: elapsed } };
    } catch {
      return { id: project.id, result: { status: 'unreachable' as const } };
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, []);

  // Batch health-check state update into a single setState so cards don't re-render 5 separate times
  const checkAllDeployments = useCallback(async () => {
    setIsCheckingAll(true);
    const results = await Promise.all(liveProjects.map((proj) => probeProject(proj)));
    const nextMap: Record<string, HealthCheckResult> = {};
    for (const item of results) {
      if (item) nextMap[item.id] = item.result;
    }
    setHealthMap(nextMap);
    setIsCheckingAll(false);
  }, [liveProjects, probeProject]);

  // Defer background status probes slightly so initial paint & MedVision iframe get 100% bandwidth first
  useEffect(() => {
    if (liveProjects.length === 0) return;
    const timer = window.setTimeout(() => {
      checkAllDeployments();
    }, 900);
    return () => window.clearTimeout(timer);
  }, [checkAllDeployments, liveProjects.length]);

  const handleSelectLivePreview = useCallback((projectId: string) => {
    setSelectedProjectId(projectId);
    const previewEl = document.getElementById('live-preview-stage');
    if (previewEl) {
      previewEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, []);

  const activeHealth = activeProject ? healthMap[activeProject.id] : undefined;

  const otherProjectsBelow = useMemo(
    () => orderedProjects.filter((p) => p.id !== activeProject?.id),
    [orderedProjects, activeProject?.id]
  );

  return (
    <section id="build" className="py-6 space-y-10 w-full min-w-0">
      {/* Main Featured Project Showcase Stage (Editorial Dark Card) */}
      {activeProject && (
        <div id="live-preview-stage" className="rounded-3xl editorial-dark-card p-4 sm:p-8 space-y-6 w-full min-w-0 overflow-hidden">
          {/* Top Switcher Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full min-w-0">
            <div className="p-1.5 rounded-2xl sm:rounded-full bg-white/10 border border-white/10 flex flex-wrap sm:flex-nowrap items-center gap-1 w-full sm:w-auto sm:max-w-full sm:overflow-x-auto scrollbar-none">
              {liveProjects.map((proj) => {
                const isSelected = proj.id === activeProject.id;
                const health = healthMap[proj.id];
                const isOngoing = proj.id === 'wonkyendi';

                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedProjectId(proj.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-white text-neutral-950'
                        : 'text-neutral-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        health?.status === 'online'
                          ? 'bg-emerald-500'
                          : health?.status === 'unreachable'
                          ? 'bg-amber-400'
                          : 'bg-neutral-400'
                      }`}
                    />
                    <span>{proj.title}</span>
                    {isOngoing && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                          isSelected ? 'bg-neutral-900 text-white' : 'bg-white/15 text-neutral-200'
                        }`}
                      >
                        NEW
                      </span>
                    )}
                    {health?.status === 'online' && health.latencyMs && (
                      <span className={`text-[10px] font-mono ${isSelected ? 'text-neutral-500' : 'text-neutral-400'}`}>
                        {health.latencyMs}ms
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={checkAllDeployments}
              disabled={isCheckingAll}
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto shrink-0 disabled:opacity-60 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isCheckingAll ? 'animate-spin' : ''}`} />
              <span>{isCheckingAll ? 'Checking...' : 'Check Status'}</span>
            </button>
          </div>

          {/* Active Project Header & Quick Actions */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                <span className="font-semibold text-white inline-flex items-center gap-1.5">
                  {activeProject.id === 'wonkyendi' ? (
                    <Gamepad2 className="w-3.5 h-3.5 text-amber-400" />
                  ) : (
                    <Globe className="w-3.5 h-3.5 text-neutral-300" />
                  )}
                  {activeProject.subtitle}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-neutral-300">
                  <Activity className="w-3 h-3 text-emerald-400" />
                  {activeHealth?.status === 'online'
                    ? `Online (${activeHealth.latencyMs}ms)`
                    : activeHealth?.status === 'unreachable'
                    ? 'External host slow'
                    : 'Live Deployment'}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                {activeProject.title}
              </h3>

              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {activeProject.description}
              </p>

              {/* Key Highlights for Active Project */}
              {activeProject.features && activeProject.features.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                  {activeProject.features.slice(0, 4).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-[11px] text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenCaseStudy(activeProject)}
                className="px-4 py-2.5 rounded-full bg-white hover:bg-neutral-200 text-neutral-950 font-semibold text-xs cursor-pointer flex items-center gap-1.5 transition-colors"
              >
                <span>Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <span>Open Live App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              {activeProject.githubUrl && (
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-colors"
                  title="View on GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Metrics & Stack Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {(activeProject.metrics || []).map((metric, idx) => (
                <div key={idx} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs">
                  <span className="text-neutral-400 mr-1.5">{metric.label}:</span>
                  <span className="font-semibold text-white">{metric.value}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(activeProject.technologies || []).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full border border-white/15 text-[11px] font-medium text-neutral-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Static Link Snapshot Preview Frame */}
          {activeProject.liveUrl && (
            <WebsitePreview
              key={activeProject.id}
              url={activeProject.liveUrl}
              title={activeProject.title}
              tagline={activeProject.tagline}
              heightClass="h-60 sm:h-96 lg:h-[480px]"
              allowLiveIframe={false}
            />
          )}
        </div>
      )}

      {/* Other Projects Below — Visual Link Previews */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-600">
            More Projects &amp; Previews ({otherProjectsBelow.length})
          </h3>
          <span className="text-xs text-slate-500">
            Click Expand on any card for a full-size preview
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full min-w-0">
          {otherProjectsBelow.map((project, idx) => {
            const health = healthMap[project.id];

            return (
              <div
                key={project.id}
                className="rounded-3xl bg-neutral-100/80 border border-neutral-200/80 hover:border-neutral-300 p-4 sm:p-5 flex flex-col justify-between transition-all gap-4 min-w-0 w-full overflow-hidden"
              >
                <div className="space-y-3.5">
                  <MiniCardPreview
                    project={project}
                    health={health}
                    staggerIndex={idx}
                    onSelectLive={handleSelectLivePreview}
                  />

                  <div className="space-y-1.5 px-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-neutral-900 truncate">
                        {project.role.split('|')[0].trim()}
                      </span>
                      {project.id === 'wonkyendi' && (
                        <span className="px-2 py-0.5 rounded-full editorial-copper-pill font-mono text-[10px] font-semibold shrink-0">
                          Ongoing Dev
                        </span>
                      )}
                    </div>

                    <div>
                      <h4 className="text-base font-display font-bold text-neutral-950">
                        {project.title}
                      </h4>
                      <p className="text-[11px] font-medium text-neutral-500 line-clamp-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2">
                      {project.description}
                    </p>

                    {project.metrics && project.metrics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.metrics.slice(0, 2).map((m, mIdx) => (
                          <span
                            key={mIdx}
                            className="px-2.5 py-0.5 rounded-full bg-white border border-neutral-200/70 text-[10px] font-medium text-neutral-700"
                          >
                            {m.label}: <strong className="text-neutral-950">{m.value}</strong>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex items-center gap-2 px-1">
                  {project.liveUrl ? (
                    <button
                      type="button"
                      onClick={() => handleSelectLivePreview(project.id)}
                      className="flex-1 py-2.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      <span>Expand Preview</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project)}
                      className="flex-1 py-2.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {project.liveUrl && (
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(project)}
                      className="px-3.5 py-2.5 rounded-full bg-white hover:bg-neutral-200/70 border border-neutral-200 text-neutral-900 font-semibold text-xs transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-full bg-white hover:bg-neutral-200/70 border border-neutral-200 text-neutral-700 transition-colors"
                      title={`Open ${project.title}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
