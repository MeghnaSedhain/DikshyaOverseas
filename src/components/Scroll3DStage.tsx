import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

interface Scroll3DStageProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'left' | 'right';
  intensity?: number;
}

/**
 * Apple-style scroll-driven 3D perspective stage.
 * As the visitor scrolls past, the frame smoothly rotates across X/Y axes,
 * scales gracefully into focus, and sweeps a subtle specular glass sheen across
 * the surface. Moving the cursor adds tactile spring-smoothed 3D tilt.
 */
export default function Scroll3DStage({
  children,
  className = '',
  direction = 'left',
  intensity = 1,
}: Scroll3DStageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });

  const sign = direction === 'left' ? 1 : -1;

  // Smooth spring-damped scroll rotation curves
  const rawRotateY = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [13 * sign * intensity, 0, -9 * sign * intensity]
  );
  const rawRotateX = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [8 * intensity, 0, -5 * intensity]
  );
  const rawScale = useTransform(scrollYProgress, [0, 0.42, 0.85, 1], [0.92, 1, 1, 0.96]);
  const sheenX = useTransform(scrollYProgress, [0.05, 0.95], ['-65%', '125%']);

  const scrollRotateY = useSpring(rawRotateY, { stiffness: 110, damping: 24, mass: 0.5 });
  const scrollRotateX = useSpring(rawRotateX, { stiffness: 110, damping: 24, mass: 0.5 });
  const scrollScale = useSpring(rawScale, { stiffness: 120, damping: 26 });

  // Pointer micro-tilt layered delicately on top
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltY = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const tiltX = useSpring(pointerY, { stiffness: 180, damping: 22 });

  const combinedRotateY = useTransform([scrollRotateY, tiltY], ([s, p]) => Number(s) + Number(p));
  const combinedRotateX = useTransform([scrollRotateX, tiltX], ([s, p]) => Number(s) + Number(p));

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * 10 * intensity);
    pointerY.set(-ny * 8 * intensity);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1400 }}
      className={`relative ${className}`}
    >
      <motion.div
        style={{
          rotateY: combinedRotateY,
          rotateX: combinedRotateX,
          scale: scrollScale,
          transformStyle: 'preserve-3d',
        }}
        className="relative will-change-transform rounded-2xl"
      >
        {children}

        {/* Moving Apple-style specular glass highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
        >
          <motion.div
            style={{ x: sheenX }}
            className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.14] to-transparent"
          />
        </div>
      </motion.div>
    </div>
  );
}
