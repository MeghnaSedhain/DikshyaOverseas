import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

/**
 * Tactile Apple-style 3D perspective hover card with cursor-tracking
 * specular light sheen. Child layers can use `transform: translateZ(Npx)`
 * to float subtly closer to the viewer during interaction.
 */
export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 8,
  glare = true,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [hovering, setHovering] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const rotateY = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.45 });
  const rotateX = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.45 });

  const glareBg = useTransform(
    [glareX, glareY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 36%, transparent 68%)`
  );

  const canHoverPointer = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !canHoverPointer() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set((px - 0.5) * 2 * maxTilt);
    rawY.set(-(py - 0.5) * 2 * maxTilt);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleEnter = () => {
    if (!prefersReduced && canHoverPointer()) setHovering(true);
  };

  const handleLeave = () => {
    setHovering(false);
    rawX.set(0);
    rawY.set(0);
  };

  const wrapperClassName = `relative h-full w-full min-w-0 min-h-0 overflow-hidden ${className}`;

  if (prefersReduced) {
    return <div className={wrapperClassName}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ perspective: 1100 }}
      className={wrapperClassName}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full min-w-0 min-h-0 will-change-transform"
      >
        {children}

        {glare && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            animate={{ opacity: hovering ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 rounded-2xl"
          />
        )}
      </motion.div>
    </div>
  );
}
