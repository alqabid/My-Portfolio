import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion
} from 'motion/react';
import { RotateCw, ShieldCheck } from 'lucide-react';

interface DigitalIdBadgeProps {
  onOpenResume?: () => void;
}

export const DigitalIdBadge: React.FC<DigitalIdBadgeProps> = ({ onOpenResume }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Elastic drag offsets (snap back to 0,0)
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  // Pointer tilt coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 20, mass: 0.55 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Tilt from pointer + slight swing from elastic drag
  const pointerTiltX = useTransform(smoothMouseY, [-0.5, 0.5], [10, -10]);
  const pointerTiltY = useTransform(smoothMouseX, [-0.5, 0.5], [-12, 12]);
  const dragSwingZ = useTransform(dragX, [-120, 120], [14, -14]);

  // Dynamic lanyard strap angle & stretch following dragX / dragY
  const strapRotate = useTransform(dragX, [-140, 140], [26, -26]);
  const strapScaleY = useTransform(dragY, [-60, 120], [0.75, 1.85]);

  // Cursor-tracked diagonal glare
  const glareX = useTransform(smoothMouseX, [-0.5, 0.5], [10, 90]);
  const glareY = useTransform(smoothMouseY, [-0.5, 0.5], [10, 90]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle 140px at ${gx}% ${gy}%, rgba(255,255,255,0.28), rgba(186,230,253,0.10) 45%, transparent 75%)`
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isDragging || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(Math.max(-0.5, Math.min(0.5, nx)));
    mouseY.set(Math.max(-0.5, Math.min(0.5, ny)));
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center select-none w-[196px] sm:w-[208px]"
      style={{ perspective: 1100 }}
    >
      {/* Top Anchor Lanyard Strap (stretches & pivots elastically with drag) */}
      <div className="relative h-9 w-full flex justify-center items-start pointer-events-none z-20">
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotate: strapRotate,
                  scaleY: strapScaleY,
                  transformOrigin: 'top center'
                }
          }
          className="w-5 h-10 bg-gradient-to-b from-[#4B6B82] to-[#3B576C] rounded-b-sm shadow-sm flex items-center justify-center overflow-hidden border-x border-white/20"
        >
          <span className="text-[5.5px] font-mono font-bold tracking-widest text-neutral-950/80 uppercase -rotate-90 whitespace-nowrap">
            ABDUL QABID
          </span>
        </motion.div>
      </div>

      {/* Draggable Elastic Badge + Metallic Clasp */}
      <motion.div
        drag={!shouldReduceMotion}
        dragSnapToOrigin
        dragElastic={0.48}
        dragTransition={{ bounceStiffness: 280, bounceDamping: 18 }}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => {
          window.setTimeout(() => setIsDragging(false), 60);
        }}
        style={
          shouldReduceMotion
            ? undefined
            : {
                x: dragX,
                y: dragY,
                rotateZ: dragSwingZ,
                transformStyle: 'preserve-3d'
              }
        }
        whileDrag={{ cursor: 'grabbing', scale: 1.02 }}
        className="relative w-full cursor-grab touch-none z-30 -mt-2"
      >
        {/* Metallic Swivel Clasp Holder */}
        <div className="flex justify-center relative z-30 -mb-3 pointer-events-none">
          <svg
            width="28"
            height="32"
            viewBox="0 0 28 32"
            fill="none"
            className="drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)]"
            aria-hidden="true"
          >
            {/* D-Ring */}
            <rect
              x="5"
              y="2"
              width="18"
              height="9"
              rx="4"
              stroke="#9CA3AF"
              strokeWidth="2.4"
              fill="none"
            />
            {/* Swivel Barrel */}
            <rect x="10.5" y="10" width="7" height="4" rx="1.5" fill="#6B7280" />
            {/* Hook Clasp */}
            <path
              d="M12.5 14 H15.5 V24 C15.5 26.8 11.5 27.5 11.5 24.5"
              stroke="#D1D5DB"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="14" cy="17.5" r="1.4" fill="#4B5563" />
          </svg>
        </div>

        {/* 3D Tilt + Front/Back Flip Container */}
        <motion.div
          ref={cardRef}
          onClick={() => {
            if (!isDragging) setIsFlipped((prev) => !prev);
          }}
          onPointerEnter={() => setIsHovered(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={
            shouldReduceMotion
              ? { transformStyle: 'preserve-3d' }
              : {
                  rotateX: pointerTiltX,
                  rotateY: isFlipped ? 180 : pointerTiltY,
                  transformStyle: 'preserve-3d'
                }
          }
          className="relative w-full h-[268px] sm:h-[280px]"
        >
          {/* ==================== FRONT FACE (BadgeFolio Style) ==================== */}
          <div
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-[18px] bg-gradient-to-br from-[#5B7B91]/90 via-[#446175]/95 to-[#2D4252] text-white border border-white/30 shadow-[0_22px_45px_-14px_rgba(15,23,42,0.45),inset_0_1px_1px_rgba(255,255,255,0.45)] overflow-hidden flex flex-col justify-between p-3.5"
          >
            {/* Diagonal Glass Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -left-10 w-48 h-48 bg-gradient-to-br from-white/30 via-white/5 to-transparent rotate-12 blur-md"
            />

            {/* Cursor-tracked Glare */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  background: glareBackground,
                  opacity: isHovered ? 1 : 0.2
                }}
              />
            )}

            {/* Slot Hole */}
            <div className="flex justify-center pt-0.5 relative z-10">
              <div className="w-3.5 h-3.5 rounded-full bg-neutral-900/35 border border-white/25 shadow-inner" />
            </div>

            {/* Bold Stacked Name Overlapping Portrait */}
            <div className="relative z-10 -mt-1">
              <div className="leading-[0.88] tracking-tight font-display font-extrabold">
                <span className="block text-[20px] text-neutral-950">ABDUL</span>
                <span className="block text-[20px] text-white/95">QABID</span>
              </div>

              {/* Monochrome Portrait Inset */}
              <div className="mt-1.5 rounded-xl overflow-hidden bg-neutral-900/40 border border-white/20 h-[126px] sm:h-[134px] shadow-inner">
                <img
                  src="/abdul-badge.jpg"
                  alt="Abdul Qabid Siaka"
                  className="w-full h-full object-cover object-top"
                  draggable={false}
                />
              </div>
            </div>

            {/* Bottom ID & Barcode Strip */}
            <div className="relative z-10 flex items-end justify-between gap-2 pt-1">
              <div className="space-y-1">
                <span className="text-[8px] font-mono font-semibold text-neutral-950/80 block leading-none">
                  ID: 0090
                </span>
                {/* Crisp Vector Barcode */}
                <svg width="78" height="16" viewBox="0 0 78 16" className="fill-neutral-950" aria-hidden="true">
                  <rect x="0" y="0" width="2" height="16" />
                  <rect x="4" y="0" width="1" height="16" />
                  <rect x="7" y="0" width="3" height="16" />
                  <rect x="12" y="0" width="1" height="16" />
                  <rect x="15" y="0" width="2" height="16" />
                  <rect x="19" y="0" width="1" height="16" />
                  <rect x="22" y="0" width="3" height="16" />
                  <rect x="27" y="0" width="2" height="16" />
                  <rect x="31" y="0" width="1" height="16" />
                  <rect x="34" y="0" width="2" height="16" />
                  <rect x="38" y="0" width="1" height="16" />
                  <rect x="41" y="0" width="3" height="16" />
                  <rect x="46" y="0" width="1" height="16" />
                  <rect x="49" y="0" width="2" height="16" />
                  <rect x="54" y="0" width="4" height="16" />
                  <rect x="61" y="0" width="3" height="16" />
                  <rect x="67" y="0" width="4" height="16" />
                </svg>
              </div>

              <div className="text-right text-[8px] font-mono font-semibold text-neutral-950/85 leading-tight">
                <span className="block">DEV &amp;</span>
                <span className="block">DSGN.</span>
              </div>
            </div>
          </div>

          {/* ==================== BACK FACE (Turned 180deg) ==================== */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)'
            }}
            className="absolute inset-0 rounded-[18px] bg-[#0B0C10] text-white border border-white/20 shadow-[0_22px_45px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden flex flex-col justify-between p-3.5"
          >
            {/* Top Slot + Wordmark */}
            <div className="space-y-2">
              <div className="flex justify-center pt-0.5">
                <div className="w-3.5 h-3.5 rounded-full bg-neutral-900 border border-white/20" />
              </div>

              <div className="flex items-center justify-between gap-2">
                <img
                  src="/logo-white.png"
                  alt="Abdul Qabid"
                  className="h-3 w-auto object-contain"
                />
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white/10 text-[8px] font-mono text-sky-300">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  <span>VERIFIED</span>
                </span>
              </div>
            </div>

            {/* Middle Details */}
            <div className="space-y-2">
              <div>
                <h4 className="font-display font-bold text-xs text-white leading-tight">
                  Abdul Qabid Siaka
                </h4>
                <p className="text-[9px] text-neutral-400 leading-snug mt-0.5">
                  Software Developer · UI/UX Designer · Creative Technologist
                </p>
              </div>

              <div className="flex flex-wrap gap-1">
                {['React', 'TS', 'Python AI', 'AR'].map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 rounded-full bg-white/10 border border-white/10 text-[8px] font-mono text-neutral-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {onOpenResume && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenResume();
                  }}
                  className="w-full py-1.5 rounded-full bg-white hover:bg-neutral-200 text-neutral-950 font-semibold text-[10px] transition-colors cursor-pointer"
                >
                  Open Resume
                </button>
              )}
            </div>

            {/* Bottom QR + Flip Hint */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
              <div className="space-y-0.5">
                <span className="text-[8px] font-mono text-neutral-500 block">ACCRA · GH</span>
                <span className="text-[8px] font-mono text-neutral-300 inline-flex items-center gap-1">
                  <RotateCw className="w-2.5 h-2.5" />
                  <span>Tap to flip</span>
                </span>
              </div>

              <div className="w-8 h-8 rounded-md bg-white p-1 shrink-0" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="w-full h-full fill-neutral-950">
                  <rect x="2" y="2" width="7" height="7" rx="1" />
                  <rect x="4" y="4" width="3" height="3" fill="#fff" />
                  <rect x="15" y="2" width="7" height="7" rx="1" />
                  <rect x="17" y="4" width="3" height="3" fill="#fff" />
                  <rect x="2" y="15" width="7" height="7" rx="1" />
                  <rect x="4" y="17" width="3" height="3" fill="#fff" />
                  <rect x="11" y="2" width="2" height="2" />
                  <rect x="11" y="6" width="2" height="4" />
                  <rect x="2" y="11" width="4" height="2" />
                  <rect x="8" y="11" width="4" height="2" />
                  <rect x="14" y="11" width="3" height="2" />
                  <rect x="19" y="11" width="3" height="2" />
                  <rect x="11" y="15" width="2" height="4" />
                  <rect x="15" y="15" width="3" height="3" />
                  <rect x="20" y="15" width="2" height="2" />
                  <rect x="15" y="20" width="2" height="2" />
                  <rect x="19" y="19" width="3" height="3" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Subtle Interaction Hint */}
      <span className="mt-2 text-[9px] font-mono text-neutral-500/90 tracking-wide">
        Drag or tap badge to flip
      </span>
    </motion.div>
  );
};
