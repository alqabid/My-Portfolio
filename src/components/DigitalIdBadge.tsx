import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
  useReducedMotion
} from 'motion/react';
import { MapPin, Briefcase, Lock, RotateCw, ShieldCheck, Star, Sparkles } from 'lucide-react';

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
  const dragVelX = useVelocity(dragX);

  // Pointer tilt coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Tuned spring physics: slight elastic delay + subtle natural overshoot on release
  const springConfig = { stiffness: 155, damping: 14, mass: 0.78 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Rotational inertia from cursor velocity (carries momentum on quick flicks / direction changes)
  const velX = useVelocity(smoothMouseX);
  const velY = useVelocity(smoothMouseY);
  const inertiaConfig = { stiffness: 110, damping: 13, mass: 0.9 };
  const smoothVelX = useSpring(velX, inertiaConfig);
  const smoothVelY = useSpring(velY, inertiaConfig);

  // Subtle idle floating & micro-sway driven by requestAnimationFrame
  const idleY = useMotionValue(0);
  const idleRotY = useMotionValue(0);
  const idleRotZ = useMotionValue(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const damp = isDragging ? 0 : 1;
      idleY.set(Math.sin(t * 1.15) * 2.4 * damp);
      idleRotY.set(Math.cos(t * 0.7) * 1.6 * damp);
      idleRotZ.set(Math.sin(t * 0.85) * 1.1 * damp);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldReduceMotion, isDragging, idleY, idleRotY, idleRotZ]);

  // Smooth 3D flip spring (front <-> back)
  const flipTarget = useMotionValue(0);
  useEffect(() => {
    flipTarget.set(isFlipped ? 180 : 0);
  }, [isFlipped, flipTarget]);
  const smoothFlipY = useSpring(flipTarget, { stiffness: 170, damping: 19, mass: 0.85 });

  // Realistic 3D rotation across X, Y, and Z axes combining cursor tilt + velocity inertia + idle float
  const combinedRotateX = useTransform([smoothMouseY, smoothVelY], ([my, vy]) => {
    const base = -Number(my) * 22;
    const momentum = Math.max(-6, Math.min(6, -Number(vy) * 1.8));
    return base + momentum;
  });

  const combinedRotateY = useTransform(
    [smoothMouseX, smoothVelX, smoothFlipY, idleRotY],
    ([mx, vx, flip, iry]) => {
      const base = Number(mx) * 26;
      const momentum = Math.max(-7, Math.min(7, Number(vx) * 2.1));
      return Number(flip) + base + momentum + Number(iry);
    }
  );

  const combinedRotateZ = useTransform([smoothMouseX, smoothMouseY, smoothVelX, idleRotZ], ([mx, my, vx, irz]) => {
    const twist = Number(mx) * Number(my) * 14 + Number(mx) * 3.5;
    const momentum = Math.max(-5, Math.min(5, -Number(vx) * 1.5));
    return twist + momentum + Number(irz);
  });

  // Pendulum swing on drag + velocity inertia
  const rawDragSwing = useTransform([dragX, dragVelX], ([dx, dvx]) => {
    const angle = -Number(dx) * 0.11 - Math.max(-10, Math.min(10, Number(dvx) * 0.012));
    return Math.max(-22, Math.min(22, angle));
  });
  const dragSwingZ = useSpring(rawDragSwing, { stiffness: 190, damping: 16, mass: 0.7 });

  // Anchor point sits 180px above the chrome ring's top center (under the fixed top Navbar)
  // Because the badge pivots from its top chrome ring (transformOrigin: '50% 6px'),
  // the ring attachment point stays strictly at (dragX, dragY + 6) at all times!
  const ANCHOR_HEIGHT = 180;
  const strapRotate = useTransform([dragX, dragY], ([dx, dy]) => {
    const x = Number(dx);
    const y = Number(dy) + ANCHOR_HEIGHT + 8;
    return `${-Math.atan2(x, Math.max(40, y)) * (180 / Math.PI)}deg`;
  });
  const strapHeight = useTransform([dragX, dragY], ([dx, dy]) => {
    const x = Number(dx);
    const y = Number(dy) + ANCHOR_HEIGHT + 8;
    return Math.hypot(x, Math.max(40, y)) + 6; // +6px loops cleanly into the top of the chrome ring
  });

  // Dynamic lighting & glare responding to spring-smoothed rotation
  const glareX = useTransform([smoothMouseX, smoothVelX], ([mx, vx]) =>
    Math.max(5, Math.min(95, 50 + Number(mx) * 80 + Number(vx) * 6))
  );
  const glareY = useTransform([smoothMouseY, smoothVelY], ([my, vy]) =>
    Math.max(5, Math.min(95, 50 + Number(my) * 80 + Number(vy) * 6))
  );
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle 160px at ${gx}% ${gy}%, rgba(255,255,255,0.44), rgba(255,255,255,0.14) 42%, transparent 76%)`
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
      className="relative flex flex-col items-center select-none w-[204px] sm:w-[216px]"
      style={{ perspective: 1100 }}
    >
      {/* Continuous Top Lanyard Strap extending from under the Navbar straight into the Chrome Ring */}
      <div className="relative h-4 w-full flex justify-center items-start pointer-events-none z-20">
        <motion.div
          style={
            shouldReduceMotion
              ? { height: ANCHOR_HEIGHT + 14 }
              : {
                  rotate: strapRotate,
                  height: strapHeight,
                  transformOrigin: 'top center'
                }
          }
          className="absolute -top-[180px] w-4 bg-gradient-to-b from-neutral-900 via-neutral-900 to-neutral-950 rounded-b-full shadow-sm flex items-end justify-center pb-12 border-x border-white/15"
        >
          <span className="text-[5.5px] font-mono font-bold tracking-widest text-white/75 uppercase -rotate-90 whitespace-nowrap">
            ABDUL QABID
          </span>
        </motion.div>
      </div>

      {/* Draggable Elastic Badge + Real Chrome Swivel Clasp Holder (pivots from top ring!) */}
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
                transformOrigin: '50% 6px',
                transformStyle: 'preserve-3d'
              }
        }
        whileDrag={{ cursor: 'grabbing', scale: 1.02 }}
        className="relative w-full cursor-grab touch-none z-30 -mt-3"
      >
        {/* Real Photorealistic Chrome Swivel Clasp Holder — elevated in Z-space (translateZ) so 3D card tilt never clips/intersects it */}
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  y: idleY,
                  transform: 'translateZ(28px)'
                }
          }
          className="flex justify-center relative z-40 -mb-6 pointer-events-none"
        >
          <img
            src="/badge-clasp.png"
            alt=""
            draggable={false}
            className="w-7 h-auto object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.32)]"
          />
        </motion.div>

        {/* 3D Tilt (X, Y, Z) + Inertia + Idle Float + Front/Back Flip Container (pivots around punch hole!) */}
        <motion.div
          ref={cardRef}
          onClick={() => {
            if (!isDragging) setIsFlipped((prev) => !prev);
          }}
          onPointerEnter={() => setIsHovered(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            shouldReduceMotion
              ? { transformStyle: 'preserve-3d' }
              : {
                  y: idleY,
                  rotateX: combinedRotateX,
                  rotateY: combinedRotateY,
                  rotateZ: combinedRotateZ,
                  transformOrigin: '50% 16px',
                  transformStyle: 'preserve-3d'
                }
          }
          className="relative w-full h-[290px] sm:h-[304px] z-10"
        >
          {/* ==================== FRONT FACE (Creator Alert Lavender & Cobalt Collage) ==================== */}
          <div
            style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
            className="absolute inset-0 rounded-[18px] bg-[#ECE7F4] text-neutral-950 border border-black/10 shadow-[0_24px_50px_-14px_rgba(15,23,42,0.32),inset_0_1px_0_rgba(255,255,255,0.85)] overflow-hidden flex flex-col justify-between p-3.5"
          >
            {/* Cursor-tracked Subtle Glare */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30"
                style={{
                  background: glareBackground,
                  opacity: isHovered ? 0.9 : 0.15
                }}
              />
            )}

            {/* Decorative Corner Accents */}
            <svg
              width="34"
              height="18"
              viewBox="0 0 34 18"
              fill="none"
              className="absolute top-2.5 left-3 pointer-events-none opacity-85"
              aria-hidden="true"
            >
              <path
                d="M2 14 C7 3, 12 16, 19 6 C23 1, 27 12, 32 7"
                stroke="#EA7846"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <div
              aria-hidden="true"
              className="absolute -top-3 right-6 w-7 h-7 rounded-full bg-[#C68B6B]/85 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-2 w-10 h-7 rounded-full bg-[#9E7CD8]/85 pointer-events-none"
            />

            {/* Top Punch Hole + Mini Brand Mark */}
            <div className="relative z-10 flex items-center justify-between pt-0.5">
              <span className="w-4" />
              <div className="w-4 h-4 rounded-full bg-[#D8D3E2] border border-black/15 shadow-inner" />
              <div className="w-4 h-4 rounded-md bg-neutral-950 text-white flex items-center justify-center">
                <Sparkles className="w-2.5 h-2.5 text-sky-300" />
              </div>
            </div>

            {/* Bold Stacked Header ("Creator / Builder" + Pink Badge) */}
            <div className="relative z-10 mt-1">
              <div className="leading-[0.95] font-display font-extrabold tracking-tight text-[19px] text-neutral-950">
                <span className="block">Creator</span>
                <span className="inline-flex items-center gap-1.5">
                  <span>Builder</span>
                  <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded-md bg-[#E663A8] text-white text-[9px] font-mono -rotate-3 shadow-sm">
                    DEV
                  </span>
                </span>
              </div>
            </div>

            {/* Cobalt-Blue Torn-Paper Collage Frame + Monochrome Portrait */}
            <div className="relative z-10 my-1.5 h-[120px] sm:h-[128px] w-full flex items-end justify-center overflow-hidden rounded-xl bg-[#1D74E8] shadow-inner">
              {/* Subtle Torn Paper Top/Bottom Edges */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-2 bg-[#ECE7F4]"
                style={{
                  clipPath:
                    'polygon(0 0, 100% 0, 100% 55%, 92% 90%, 84% 40%, 75% 85%, 64% 35%, 54% 85%, 44% 30%, 35% 90%, 24% 40%, 14% 80%, 5% 35%, 0 70%)'
                }}
              />
              <img
                src="/abdul-portrait.png"
                alt="Abdul Qabid Siaka"
                draggable={false}
                className="relative z-10 h-[116px] sm:h-[124px] w-auto object-contain object-bottom"
              />
              {/* Playful Pink Swirl Accent */}
              <svg
                width="68"
                height="26"
                viewBox="0 0 68 26"
                fill="none"
                className="absolute bottom-1 right-1 z-20 pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M4 20 C22 26, 54 18, 42 8 C35 2, 18 10, 32 16 C45 22, 60 12, 65 4"
                  stroke="#EB89C5"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2 bg-[#ECE7F4] z-20"
                style={{
                  clipPath:
                    'polygon(0 100%, 100% 100%, 100% 45%, 90% 15%, 80% 65%, 70% 20%, 58% 70%, 48% 15%, 36% 65%, 24% 20%, 12% 70%, 0 30%)'
                }}
              />
            </div>

            {/* Mini Stat Pills + View Resume Pill */}
            <div className="relative z-10 flex items-center justify-between gap-1">
              <div className="flex items-center gap-1">
                <span className="px-1.5 py-0.5 rounded bg-[#E7BED6]/80 text-[8.5px] font-semibold text-neutral-900">
                  850K+ AR
                </span>
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[#EBC6AF]/85 text-[8.5px] font-semibold text-neutral-900">
                  <Star className="w-2.5 h-2.5 fill-neutral-900" />
                  <span>8+ Apps</span>
                </span>
              </div>

              {onOpenResume && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenResume();
                  }}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/90 hover:bg-white border border-black/10 text-[8px] font-semibold text-neutral-900 shadow-xs cursor-pointer"
                >
                  <Lock className="w-2 h-2" />
                  <span>view resume</span>
                </button>
              )}
            </div>

            {/* Name & Location Footer */}
            <div className="relative z-10 pt-1">
              <h3 className="font-display font-bold text-[13px] text-neutral-950 leading-tight">
                Abdul Qabid Siaka
              </h3>
              <div className="mt-0.5 flex items-center gap-2 text-[8.5px] text-neutral-700 font-medium">
                <span className="inline-flex items-center gap-0.5 truncate">
                  <MapPin className="w-2.5 h-2.5 text-neutral-900 shrink-0" />
                  Accra, Ghana
                </span>
                <span className="inline-flex items-center gap-0.5 truncate">
                  <Briefcase className="w-2.5 h-2.5 text-neutral-900 shrink-0" />
                  Software &amp; Design
                </span>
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
            className="absolute inset-0 rounded-[18px] bg-[#0B0C10] text-white border border-white/20 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden flex flex-col justify-between p-3.5"
          >
            {/* Top Punch Hole + Wordmark */}
            <div className="space-y-2">
              <div className="flex justify-center pt-0.5">
                <div className="w-4 h-4 rounded-full bg-neutral-900 border border-white/20" />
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
            <div className="space-y-2.5">
              <div>
                <h4 className="font-display font-bold text-xs text-white leading-tight">
                  Abdul Qabid Siaka
                </h4>
                <p className="text-[9px] text-neutral-400 leading-snug mt-0.5">
                  Software Developer · UI/UX Designer · Creative Technologist
                </p>
              </div>

              <div className="flex flex-wrap gap-1">
                {['React', 'TypeScript', 'Python AI', 'Lens AR'].map((tag) => (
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
                <span className="text-[8px] font-mono text-neutral-500 block">ID: AQ-2026</span>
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
