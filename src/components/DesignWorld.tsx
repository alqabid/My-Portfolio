import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Palette,
  MessageSquare,
  Mail,
  ArrowRight,
  ExternalLink,
  Eye,
  ZoomIn,
  ZoomOut,
  X,
  ChevronLeft,
  ChevronRight,
  Search,
  Upload
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CursorType, DesignItem } from '../types';

interface DesignWorldProps {
  onSetCursor?: (type: CursorType, text?: string) => void;
}

export const DesignWorld: React.FC<DesignWorldProps> = () => {
  const {
    personalInfo: PERSONAL_INFO,
    designItems,
    isAdminLoggedIn,
    setIsAdminPortalOpen
  } = usePortfolio();

  // Category filter and search
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Lightbox modal state
  const [selectedDesign, setSelectedDesign] = useState<DesignItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedDesign) return;

      if (e.key === 'Escape') {
        setSelectedDesign(null);
        setZoomLevel(1);
      } else if (e.key === 'ArrowRight') {
        navigateDesign(1);
      } else if (e.key === 'ArrowLeft') {
        navigateDesign(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDesign, designItems]);

  useEffect(() => {
    setZoomLevel(1);
  }, [selectedDesign]);

  const categories = useMemo(() => [
    { id: 'all', label: 'All Work' },
    { id: 'flyers', label: 'Flyers & Events' },
    { id: 'thumbnails', label: 'Thumbnails' },
    { id: 'branding', label: 'Logos & Branding' },
    { id: 'posters', label: 'Posters' },
    { id: 'social', label: 'Social Content' },
    { id: 'ar-frames', label: 'AR Lens Frames' }
  ], []);

  const filteredDesigns = useMemo(() => {
    return designItems.filter((item) => {
      let matchesCategory = true;
      if (selectedCategory === 'flyers') {
        matchesCategory = item.category === 'flyers' || item.tags.some(t => t.toLowerCase().includes('flyer'));
      } else if (selectedCategory === 'thumbnails') {
        matchesCategory = item.category === 'thumbnails' || item.tags.some(t => t.toLowerCase().includes('thumbnail'));
      } else if (selectedCategory === 'posters') {
        matchesCategory = item.category === 'posters' || item.tags.some(t => t.toLowerCase().includes('poster'));
      } else if (selectedCategory === 'branding') {
        matchesCategory = item.category === 'branding' || item.category === 'marketing' || item.tags.some(t => t.toLowerCase().includes('logo'));
      } else if (selectedCategory === 'social') {
        matchesCategory = item.category === 'social' || item.category === 'ui';
      } else if (selectedCategory === 'ar-frames') {
        matchesCategory = item.category === 'ar-frames' || item.tags.some(t => t.toLowerCase().includes('ar'));
      }

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query ||
        item.title.toLowerCase().includes(query) ||
        (item.description || '').toLowerCase().includes(query) ||
        (item.clientOrProject || '').toLowerCase().includes(query) ||
        (item.tools || []).some(t => t.toLowerCase().includes(query)) ||
        (item.tags || []).some(t => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [designItems, selectedCategory, searchQuery]);

  const navigateDesign = (direction: number) => {
    if (!selectedDesign) return;
    const currentIndex = filteredDesigns.findIndex((d) => d.id === selectedDesign.id);
    if (currentIndex === -1) return;

    let newIndex = currentIndex + direction;
    if (newIndex < 0) newIndex = filteredDesigns.length - 1;
    if (newIndex >= filteredDesigns.length) newIndex = 0;

    setSelectedDesign(filteredDesigns[newIndex]);
  };

  return (
    <section id="design" className="py-10 sm:py-16 px-0 sm:px-4 max-w-7xl mx-auto w-full min-w-0">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
        <div>
          <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block mb-2">
            Creative Direction
          </span>
          <h2 className="text-2xl sm:text-5xl font-display font-bold text-neutral-950 tracking-tight">
            Brand &amp; Visual Design
          </h2>
        </div>
        <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
          Promotional event flyers, YouTube thumbnails, and digital campaign assets engineered with strong focal hierarchy and typography.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="mb-8 sm:mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 p-2.5 sm:p-2 rounded-2xl md:rounded-full bg-neutral-100 border border-neutral-200/80 w-full min-w-0">
        {/* Category Controls */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:overflow-x-auto scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-neutral-950 text-white'
                    : 'text-neutral-600 hover:text-neutral-950 hover:bg-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative flex items-center md:w-64">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search designs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-neutral-200/80 text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Masonry Gallery Grid — Each Flyer Takes Its Exact Natural Size */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 mb-12 sm:mb-16 w-full min-w-0">
        {filteredDesigns.map((design) => {
          return (
            <div
              key={design.id}
              onClick={() => setSelectedDesign(design)}
              className="break-inside-avoid relative rounded-[28px] overflow-hidden group cursor-pointer shadow-[0_20px_48px_-16px_rgba(15,23,42,0.22)] hover:-translate-y-1 transition-all duration-300 bg-neutral-900"
            >
              {/* Natural-Aspect Flyer / Artwork Image */}
              <img
                src={design.imageUrl}
                alt={design.title}
                className="w-full h-auto block object-contain group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                loading="lazy"
              />

              {/* Top Frosted Category Pill */}
              <div className="absolute top-3.5 left-3.5 z-10">
                <span className="px-3 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold uppercase tracking-wider">
                  {design.category}
                </span>
              </div>

              {/* Bottom Soft Frosted Gradient & White Pill Action (Reference Card Style) */}
              <div className="absolute inset-x-0 bottom-0 z-10 pt-14 pb-4 px-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-display font-bold text-white leading-snug truncate">
                      {design.title}
                    </h3>
                    <p className="text-[11px] text-white/80 truncate mt-0.5">
                      {design.clientOrProject || (design.tools || []).join(' · ') || 'Brand & Visual Design'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDesign(design);
                    }}
                    className="px-4 py-2 rounded-full bg-white hover:bg-neutral-100 text-neutral-950 font-semibold text-xs flex items-center gap-1.5 shadow-[0_8px_20px_rgba(0,0,0,0.25)] shrink-0 cursor-pointer transition-transform active:scale-95"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedDesign && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative w-full max-w-5xl max-h-[92vh] bg-neutral-950 rounded-2xl overflow-hidden flex flex-col md:flex-row text-white"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDesign(null)}
                className="absolute top-4 right-4 z-30 p-2 rounded-full bg-neutral-900 text-neutral-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev / Next Arrows */}
              <button
                onClick={() => navigateDesign(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigateDesign(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer md:right-[380px]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Media Viewport */}
              <div className="flex-1 bg-black flex items-center justify-center p-4 sm:p-8 overflow-hidden min-h-[350px]">
                <img
                  src={selectedDesign.imageUrl}
                  alt={selectedDesign.title}
                  style={{ transform: `scale(${zoomLevel})` }}
                  className="max-h-[80vh] max-w-full object-contain rounded-lg transition-transform duration-200"
                />
              </div>

              {/* Sidebar Info */}
              <div className="w-full md:w-96 bg-neutral-900 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-neutral-400 block mb-1">
                      {selectedDesign.category}
                    </span>
                    <h3 className="text-2xl font-display font-bold text-white">
                      {selectedDesign.title}
                    </h3>
                  </div>

                  {selectedDesign.description && (
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {selectedDesign.description}
                    </p>
                  )}

                  <div className="pt-4 border-t border-neutral-800 space-y-2 text-xs text-neutral-400">
                    {selectedDesign.clientOrProject && (
                      <div>
                        <span className="text-neutral-500 block">Client / Purpose:</span>
                        <span className="text-white font-medium">{selectedDesign.clientOrProject}</span>
                      </div>
                    )}
                    {selectedDesign.tools && (
                      <div>
                        <span className="text-neutral-500 block">Tools Used:</span>
                        <span className="text-white font-medium">{selectedDesign.tools.join(', ')}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-6 border-t border-neutral-800 space-y-2">
                  <a
                    href={`https://wa.me/233257030060?text=Hi%20Abdul,%20I%20saw%20your%20design%20"${encodeURIComponent(selectedDesign.title)}"%20and%20would%20like%20to%20discuss%20a%20commission.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-xl bg-white hover:bg-neutral-100 text-neutral-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquire About Design</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Horizontal Moving Canva Expertise Marquee */}
      <div className="mb-8 relative rounded-full bg-neutral-100 border border-neutral-200/80 py-3 overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-neutral-100 to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-neutral-100 to-transparent z-10"
        />
        <div className="animate-marquee flex items-center gap-6 whitespace-nowrap text-xs font-semibold tracking-wide text-neutral-800">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6">
              <span className="text-neutral-950 font-display font-bold uppercase">
                Canva Expert
              </span>
              <span className="text-neutral-400">·</span>
              <span>5+ Years Experience in Canva</span>
              <span className="text-neutral-400">·</span>
              <span>Designing for Freelance &amp; Corporate Clients</span>
              <span className="text-neutral-400">·</span>
              <span>Event Flyers · Brand Identities · High-CTR Thumbnails</span>
              <span className="text-neutral-400">·</span>
              <span>Editable Canva Creator Templates</span>
              <span className="text-neutral-400">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Small Rectangular Canva Templates Card (Below Flyers) */}
      <div className="mb-10 flex justify-center">
        <div className="w-full max-w-md rounded-3xl bg-white border border-neutral-200/90 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.14)] overflow-hidden">
          {/* Soft Fading Banner Header */}
          <div className="relative h-28 bg-gradient-to-br from-cyan-400/35 via-indigo-400/30 to-purple-500/35 overflow-hidden">
            <div
              className="absolute inset-0 bg-gradient-to-b from-transparent via-white/35 to-white"
              aria-hidden="true"
            />
            <a
              href="https://canva.link/albpow53rbk2wdp"
              target="_blank"
              rel="noopener noreferrer"
              title="Open Canva Templates"
              className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white shadow-sm flex items-center justify-center text-neutral-800 transition-transform hover:scale-105"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Overlapping Real Canva Logo + Details */}
          <div className="px-5 pb-5 -mt-9 relative z-10">
            <div className="w-16 h-16 rounded-full bg-white p-1 shadow-md mb-3">
              <svg viewBox="0 0 64 64" className="w-full h-full" aria-label="Canva Logo" role="img">
                <defs>
                  <linearGradient id="canvaGradCard" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00C4CC" />
                    <stop offset="55%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#7D2AE8" />
                  </linearGradient>
                </defs>
                <circle cx="32" cy="32" r="30" fill="url(#canvaGradCard)" />
                <path
                  d="M42.8 39.2c-1.8 2.9-5.2 5.4-9.3 5.4-6.3 0-10.7-5.1-10.7-12.1 0-7.7 5.2-13.9 12.1-13.9 4.1 0 7.1 2 8.2 4.8.5 1.2-.2 2.4-1.4 2.7-1.1.3-2.2-.3-2.7-1.3-.8-1.5-2.1-2.3-4-2.3-4.3 0-7.4 4.3-7.4 9.9 0 4.9 2.6 8.3 6.5 8.3 2.7 0 4.8-1.5 6.1-3.5.7-1 2-1.3 3-.6.9.6 1.2 1.7.6 2.6z"
                  fill="#FFFFFF"
                />
              </svg>
            </div>

            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="min-w-0">
                <h3 className="text-lg font-display font-bold text-neutral-950 leading-tight">
                  Canva Templates
                </h3>
                <p className="text-xs text-neutral-600 mt-0.5">
                  Editable flyers, posters &amp; social kits
                </p>
                <p className="text-[11px] text-neutral-400 mt-1">
                  Abdul Qabid · Canva Creator
                </p>
              </div>
              <span className="text-[11px] font-medium text-neutral-500 shrink-0 pt-1">
                Canva
              </span>
            </div>

            {/* Bottom Stats + Dark Pill Button */}
            <div className="pt-3.5 border-t border-neutral-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-4 text-left">
                <div>
                  <span className="text-xs font-bold text-neutral-950 block leading-none">
                    {designItems.length}+
                  </span>
                  <span className="text-[10px] text-neutral-400 mt-1 block">designs</span>
                </div>
                <div className="w-px h-6 bg-neutral-200" />
                <div>
                  <span className="text-xs font-bold text-neutral-950 block leading-none">
                    1-Click
                  </span>
                  <span className="text-[10px] text-neutral-400 mt-1 block">editable</span>
                </div>
              </div>

              <a
                href="https://canva.link/albpow53rbk2wdp"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold transition-colors shrink-0"
              >
                View Templates
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Commission Card (Soft neutral surface, zero borders) */}
      <div className="p-8 sm:p-10 rounded-2xl bg-neutral-50 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl text-center md:text-left">
          <h3 className="text-2xl font-display font-bold text-neutral-950">
            Need Custom Promotional Graphics or Branding?
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            All flyer designs, event posters, and visual campaigns are created bespoke to match your brand identity and audience. Get in touch for single designs or complete marketing collateral.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            href={PERSONAL_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>WhatsApp Direct</span>
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}?subject=Design%20Inquiry`}
            className="px-5 py-3 rounded-xl bg-white hover:bg-neutral-100 text-neutral-900 font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Email for Quote</span>
          </a>
        </div>
      </div>
    </section>
  );
};
