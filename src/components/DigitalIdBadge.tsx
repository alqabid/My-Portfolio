import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

interface DigitalIdBadgeProps {
  onClick?: () => void;
}

export const DigitalIdBadge: React.FC<DigitalIdBadgeProps> = ({ onClick }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  // Normalized pointer coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for 3D tilt & magnetic pull
  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const magX = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);
  const magY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  // Dynamic glare & holographic reflection coordinates (0% to 100%)
  const glareX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle 180px at ${gx}% ${gy}%, rgba(255,255,255,0.24), rgba(168,216,255,0.10) 40%, transparent 75%)`
  );
  const holoBackground = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `linear-gradient(${115 + (Number(gx) - 50) * 0.6}deg, transparent 20%, rgba(125,211,252,0.12) 38%, rgba(216,180,254,0.14) 50%, rgba(167,243,208,0.10) 62%, transparent 80%)`
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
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
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, rotate: -2, y: 12 }}
      animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-[264px] sm:max-w-[276px] select-none"
      style={{ perspective: 1000 }}
    >
      {/* Gentle Idle Floating Wrapper */}
      <motion.div
        animate={
          shouldReduceMotion || isHovered
            ? { y: 0 }
            : { y: [0, -6, 0] }
        }
        transition={
          shouldReduceMotion || isHovered
            ? { duration: 0.25 }
            : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {/* Interactive 3D Tilt & Magnetic Card */}
        <motion.div
          ref={cardRef}
          onClick={onClick}
          onPointerEnter={() => setIsHovered(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  x: magX,
                  y: magY,
                  transformStyle: 'preserve-3d'
                }
          }
          className="relative rounded-[22px] bg-[#0B0C10] text-white border border-white/15 shadow-[0_24px_56px_-16px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden cursor-pointer touch-none"
        >
          {/* Subtle Holographic Layer */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 mix-blend-screen transition-opacity duration-300"
              style={{
                background: holoBackground,
                opacity: isHovered ? 0.9 : 0.35
              }}
            />
          )}

          {/* Cursor-Tracked Specular Glare */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
              style={{
                background: glareBackground,
                opacity: isHovered ? 1 : 0.2
              }}
            />
          )}

          {/* Lanyard Slot Cutout at Top */}
          <div className="pt-2.5 pb-1.5 flex justify-center relative z-10">
            <div className="w-11 h-2 rounded-full bg-neutral-950 border border-white/15 shadow-inner" />
          </div>

          <div className="px-4 pb-4 space-y-3 relative z-10">
            {/* Top Header: Wordmark + Verified Pill */}
            <div className="flex items-center justify-between gap-2">
              <img
                src="/logo-white.png"
                alt="Abdul Qabid"
                className="h-3.5 w-auto object-contain opacity-95"
              />
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[9px] font-mono tracking-wider text-neutral-200">
                <ShieldCheck className="w-2.5 h-2.5 text-sky-300" />
                <span>AQ-2026</span>
              </span>
            </div>

            {/* Portrait Frame */}
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-neutral-800 to-neutral-950 border border-white/10 aspect-[4/3.6]">
              <img
                src="/abdul-badge.jpg"
                alt="Abdul Qabid Siaka"
                className="w-full h-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[9px] font-mono text-neutral-300">
                <span className="px-1.5 py-0.5 rounded bg-black/50 backdrop-blur-sm border border-white/10">
                  ACCRA · GH
                </span>
                <span className="text-neutral-400">DEV // 01</span>
              </div>
            </div>

            {/* Identity Details */}
            <div className="space-y-1">
              <h3 className="font-display font-bold text-sm tracking-tight text-white leading-tight">
                Abdul Qabid Siaka
              </h3>
              <p className="text-[10px] text-neutral-400 leading-snug">
                Software Developer · UI/UX Designer · Creative Technologist
              </p>
            </div>

            {/* Compact Skill Chips */}
            <div className="flex flex-wrap gap-1">
              {['React', 'TypeScript', 'AI', 'Lens AR'].map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-full bg-white/8 border border-white/10 text-[9px] font-mono text-neutral-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Footer: QR Visual + Serial */}
            <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
              <div className="space-y-0.5">
                <span className="text-[8px] font-mono uppercase tracking-widest text-neutral-500 block">
                  CREATOR PASS
                </span>
                <span className="text-[10px] font-mono text-neutral-200 block">
                  ID: AQ-850K-AR
                </span>
              </div>

              {/* Minimalist QR-Inspired Vector */}
              <div
                className="w-8 h-8 rounded-lg bg-white p-1 shrink-0"
                aria-hidden="true"
              >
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
    </motion.div>
  );
};
