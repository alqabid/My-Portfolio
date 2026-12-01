import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Star,
  Globe
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface HeroProps {
  onExploreWork: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onOpenContact, onOpenResume }) => {
  const { personalInfo: PERSONAL_INFO, buildProjects } = usePortfolio();

  const featuredBrands = ['Juni Ghana', 'MedVision AI', 'Wonkyendi', 'UGOGO', 'Yugogoo', 'Lens Studio'];

  return (
    <>
      {/* ZENRIXA-INSPIRED STUDIO EDITORIAL HERO */}
      <section
        id="hero"
        className="relative editorial-hero-bg pt-20 sm:pt-28 pb-5 sm:pb-6 px-4 sm:px-8 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto relative min-h-[540px] lg:min-h-[680px] flex flex-col justify-between">
          {/* Giant Subtle Background Watermark Typography (Desktop Behind Portrait) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex pointer-events-none select-none absolute inset-x-0 bottom-14 justify-center overflow-hidden z-0"
          >
            <span className="font-display font-extrabold text-[190px] leading-none tracking-tighter text-white/75 uppercase whitespace-nowrap">
              QABID
            </span>
          </div>

          {/* Centered Enhanced Monochrome Studio Portrait — Desktop Absolute, Mobile Inline Stage */}
          <div className="hidden lg:flex pointer-events-none lg:absolute lg:inset-x-0 lg:top-2 lg:bottom-0 justify-center items-end z-10">
            <div className="relative w-full max-w-[680px] h-[660px] flex items-end justify-center">
              <img
                src="/abdul-portrait.png"
                alt={PERSONAL_INFO.name || 'Abdul-Qabid Siaka'}
                className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.22)]"
                style={{
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 84%, rgba(0,0,0,0) 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 84%, rgba(0,0,0,0) 100%)'
                }}
              />
            </div>
          </div>

          {/* Main 3-Zone Editorial Grid */}
          <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start pt-2 sm:pt-4 lg:pt-10">
            {/* Left Column: Headline, Rating/Impact, Pill CTAs */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5 text-left">
              <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-medium text-neutral-600">
                <span className="w-0.5 h-3.5 bg-neutral-900" />
                <span>Software Engineer &amp; Creative Technologist</span>
              </div>

              <h1 className="text-[32px] sm:text-5xl lg:text-[54px] font-display font-bold text-neutral-950 tracking-tight leading-[1.06]">
                I build from zero, delivering only what matters.
              </h1>

              {/* Impact Micro-Strip */}
              <div className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span>{buildProjects.length}+ Shipped Apps · 850K+ AR Views</span>
              </div>

              {/* Signature Pill Buttons */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  onClick={onOpenContact}
                  className="pl-4 sm:pl-5 pr-2 py-2 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold flex items-center gap-2.5 sm:gap-3 transition-colors cursor-pointer"
                >
                  <span>Chat With Me</span>
                  <span className="w-6 h-6 rounded-full bg-white text-neutral-950 flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                <button
                  onClick={onExploreWork}
                  className="px-5 py-2.5 rounded-full bg-neutral-300/75 hover:bg-neutral-300 text-neutral-900 text-xs font-semibold transition-colors cursor-pointer"
                >
                  My Works
                </button>
              </div>
            </div>

            {/* Mobile Portrait Stage (Dedicated clean framing with watermark behind) */}
            <div className="lg:hidden relative flex items-end justify-center pt-2 -mb-2 overflow-hidden">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute bottom-6 font-display font-extrabold text-[23vw] sm:text-[18vw] leading-none tracking-tighter text-white/80 uppercase"
              >
                QABID
              </span>
              <div className="relative z-10 w-full max-w-[340px] sm:max-w-[440px] h-[300px] sm:h-[380px] flex items-end justify-center">
                <img
                  src="/abdul-portrait.png"
                  alt={PERSONAL_INFO.name || 'Abdul-Qabid Siaka'}
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.2)]"
                  style={{
                    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 84%, rgba(0,0,0,0) 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 84%, rgba(0,0,0,0) 100%)'
                  }}
                />
              </div>
            </div>

            {/* Center Spacer on Desktop for Portrait */}
            <div className="hidden lg:block lg:col-span-3" />

            {/* Right Column: Floating Editorial Mini-Card + Stack Strip */}
            <div className="lg:col-span-4 flex flex-col items-stretch lg:items-end gap-5 sm:gap-8">
              <div
                onClick={onExploreWork}
                className="editorial-glass-card rounded-2xl p-2.5 flex items-center gap-3.5 lg:max-w-xs w-full cursor-pointer hover:scale-[1.02] transition-transform"
              >
                <div className="w-20 sm:w-24 h-16 sm:h-20 rounded-xl bg-neutral-950 px-2.5 flex items-center justify-center shrink-0">
                  <img
                    src="/logo-white.png"
                    alt="Abdul Qabid"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="flex flex-col justify-between py-0.5 pr-1 flex-1">
                  <div>
                    <span className="text-xs font-semibold text-neutral-950 block leading-snug">
                      Design &amp; Code<br />to explore.
                    </span>
                  </div>
                  <div className="flex items-center justify-end gap-1.5 mt-2 sm:mt-3">
                    <span className="w-6 h-6 rounded-full bg-neutral-900/10 flex items-center justify-center text-neutral-800 text-[10px]">
                      +
                    </span>
                    <span className="w-6 h-6 rounded-full bg-neutral-950 text-white flex items-center justify-center">
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Stack & Collaborations Strip */}
              <div className="w-full lg:text-right space-y-1.5 sm:space-y-2">
                <span className="text-[11px] font-medium text-neutral-500 block">
                  Featured Builds &amp; Experience
                </span>
                <div className="flex flex-wrap lg:justify-end gap-x-3.5 sm:gap-x-4 gap-y-1.5 text-xs font-semibold text-neutral-800">
                  {featuredBrands.map((brand) => (
                    <span key={brand} className="opacity-80 hover:opacity-100 transition-opacity">
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Frosted Dark Status Bar */}
          <div className="relative z-20 mt-6 lg:mt-auto editorial-frosted-bar rounded-2xl sm:rounded-full px-4 sm:px-5 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-200">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span className="truncate">Software Engineer @ Juni Ghana</span>
            </span>
            <span className="hidden sm:inline text-neutral-300">
              · Based in Accra, Ghana
            </span>
            <button
              type="button"
              onClick={onExploreWork}
              className="hover:text-white transition-colors cursor-pointer font-medium shrink-0"
            >
              · Scroll Down
            </button>
          </div>
        </div>
      </section>

      {/* EDITORIAL ABOUT STATEMENT + 4-PILL ROW ("We Create → Future") */}
      <section className="bg-white py-12 sm:py-20 px-4 sm:px-8 max-w-7xl mx-auto space-y-10 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Subtle Dotted Globe Graphic */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-[11px] font-medium text-neutral-700">
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-900" />
              <span>About Me</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-800">
                <Globe className="w-7 h-7 stroke-[1.5]" />
              </div>
              <div className="text-xs text-neutral-500 leading-relaxed max-w-[200px]">
                Engineering FinTech, AI &amp; AR products from Accra for users worldwide.
              </div>
            </div>
          </div>

          {/* Right: Mixed-weight Editorial Narrative + Social Icons */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-display leading-[1.2] tracking-tight text-neutral-950">
              I help teams elevate their value through{' '}
              <span className="text-neutral-400 font-normal">
                custom software engineering, product design, applied AI and interactive AR experiences.
              </span>
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-neutral-200/80">
              <div className="flex items-center gap-2">
                {PERSONAL_INFO.github && (
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full editorial-copper-pill flex items-center justify-center hover:opacity-90 transition-opacity"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {PERSONAL_INFO.linkedin && (
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 flex items-center justify-center transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {PERSONAL_INFO.whatsapp && (
                  <a
                    href={PERSONAL_INFO.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 flex items-center justify-center transition-colors"
                    title="WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                )}
                {PERSONAL_INFO.email && (
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 flex items-center justify-center transition-colors"
                    title="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
              </div>

              <button
                onClick={onOpenResume}
                className="px-5 py-2.5 rounded-full border border-neutral-200 hover:border-neutral-950 text-xs font-semibold text-neutral-900 flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>View Resume</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4-Pill Editorial Statement Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
          <div className="h-18 sm:h-24 md:h-28 rounded-full bg-neutral-100 flex items-center justify-center font-display text-xl sm:text-2xl md:text-3xl font-medium text-neutral-950">
            We
          </div>
          <div className="h-18 sm:h-24 md:h-28 rounded-full editorial-copper-pill flex items-center justify-center font-display text-xl sm:text-2xl md:text-3xl font-medium">
            Create
          </div>
          <button
            type="button"
            onClick={onExploreWork}
            className="h-18 sm:h-24 md:h-28 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Explore Works"
          >
            <ArrowRight className="w-7 h-7 sm:w-9 sm:h-9 stroke-[1.5]" />
          </button>
          <div className="h-18 sm:h-24 md:h-28 rounded-full bg-neutral-200/75 flex items-center justify-center font-display text-xl sm:text-2xl md:text-3xl font-medium text-neutral-500">
            Future
          </div>
        </div>
      </section>
    </>
  );
};
