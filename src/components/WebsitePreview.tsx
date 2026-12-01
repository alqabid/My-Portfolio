import React, { useState, useEffect, memo } from 'react';
import { ExternalLink, RefreshCw, Globe, ShieldCheck, Eye } from 'lucide-react';
import { playSound } from '../utils/sound';

interface WebsitePreviewProps {
  url: string;
  title: string;
  tagline?: string;
  accentColor?: string;
  heightClass?: string;
  allowLiveIframe?: boolean;
  compact?: boolean;
}

export const WebsitePreview: React.FC<WebsitePreviewProps> = memo(({
  url,
  title,
  tagline,
  accentColor = '#0F172A',
  heightClass = 'h-72 sm:h-96'
}) => {
  const [reloadKey, setReloadKey] = useState(0);
  const [providerIndex, setProviderIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setProviderIndex(0);
    setImageLoaded(false);
  }, [url, reloadKey]);

  const cleanDomain = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${cleanDomain}&sz=64`;

  // Multi-provider static snapshot URLs so every link previews reliably without live iframes
  const snapshotProviders = [
    `https://api.microlink.io?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`,
    `https://image.thum.io/get/width/1280/crop/800/noanimate/${url}`
  ];

  const hasExhaustedProviders = providerIndex >= snapshotProviders.length;
  const currentScreenshotUrl = !hasExhaustedProviders ? snapshotProviders[providerIndex] : '';

  const handleCopyUrl = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(url);
    setCopied(true);
    playSound('pop');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRefresh = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSound('click');
    setProviderIndex(0);
    setImageLoaded(false);
    setReloadKey((prev) => prev + 1);
  };

  const handleImageError = () => {
    setImageLoaded(false);
    setProviderIndex((prev) => prev + 1);
  };

  return (
    <div
      className="w-full rounded-2xl liquid-glass-dark overflow-hidden flex flex-col"
      style={{ contain: 'layout paint style' }}
    >
      {/* Glass Browser Chrome Header */}
      <div className="bg-slate-900/75 backdrop-blur-md px-3.5 py-2.5 border-b border-white/10 flex items-center justify-between gap-3 select-none">
        {/* Window controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
        </div>

        {/* Address Bar */}
        <div
          onClick={handleCopyUrl}
          className="flex-1 max-w-xl mx-auto px-3 py-1 rounded-full bg-white/10 hover:bg-white/15 border border-white/10 flex items-center justify-between gap-2 cursor-pointer transition-colors group"
          title="Click to copy URL"
        >
          <div className="flex items-center gap-2 overflow-hidden">
            <img
              src={faviconUrl}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-3.5 h-3.5 rounded-sm shrink-0"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
            <span className="text-[11px] font-mono text-slate-200 truncate">
              {url}
            </span>
          </div>

          <span className="text-[10px] font-mono text-slate-400 group-hover:text-white shrink-0 hidden sm:inline">
            {copied ? 'COPIED!' : 'COPY'}
          </span>
        </div>

        {/* Action Controls (Snapshot Preview Only) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/10 text-[10px] font-mono text-slate-200">
            <Eye className="w-3 h-3 text-sky-300" />
            <span>Preview</span>
          </span>

          <button
            type="button"
            onClick={handleRefresh}
            className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            title="Refresh Preview"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-white/15 hover:bg-white text-white hover:text-slate-950 transition-colors flex items-center gap-1"
            title="Open Site in New Tab"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Static Snapshot Preview Viewport */}
      <div className={`relative w-full ${heightClass} bg-slate-950 overflow-hidden flex items-center justify-center`}>
        {!hasExhaustedProviders ? (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-950 text-slate-400 z-10 pointer-events-none">
                <div className="w-5 h-5 rounded-full border-2 border-slate-700 border-t-sky-400 animate-spin" />
                <span className="text-[11px] font-mono">Generating preview for {cleanDomain}...</span>
              </div>
            )}
            <img
              key={`${reloadKey}-${providerIndex}`}
              src={currentScreenshotUrl}
              alt={`${title} Website Preview`}
              loading="lazy"
              decoding="async"
              onLoad={() => setImageLoaded(true)}
              onError={handleImageError}
              className={`w-full h-full object-cover object-top transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-900 via-slate-950 to-sky-950/60">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/15 mb-3"
              style={{ backgroundColor: `${accentColor}35` }}
            >
              <Globe className="w-7 h-7 text-sky-300" />
            </div>
            <h4 className="text-white font-display font-extrabold text-lg sm:text-xl">
              {title}
            </h4>
            <p className="text-slate-400 font-mono text-xs max-w-md mt-1 truncate">
              {url}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full liquid-btn-glass text-slate-950 font-semibold text-xs flex items-center gap-1.5"
              >
                <span>Open Link</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Bottom Soft Frosted Overlay + Crisp White Pill CTA */}
        <div className="absolute inset-x-0 bottom-0 pt-14 pb-4 px-4 sm:px-5 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 font-bold">
                LINK PREVIEW
              </span>
            </div>
            <h4 className="text-white font-display font-extrabold text-base sm:text-lg">
              {title}
            </h4>
            {tagline && (
              <p className="text-white/80 text-xs font-medium max-w-md line-clamp-1">
                {tagline}
              </p>
            )}
          </div>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-white hover:bg-neutral-100 text-neutral-950 font-semibold text-xs flex items-center gap-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.28)] transition-transform active:scale-95"
          >
            <span>Visit Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
});

WebsitePreview.displayName = 'WebsitePreview';
