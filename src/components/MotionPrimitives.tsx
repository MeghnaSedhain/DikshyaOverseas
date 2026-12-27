import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export const APPLE_EASE = [0.22, 1, 0.36, 1] as const;

interface WordRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  immediate?: boolean;
}

/**
 * Reserved for signature display headlines (Hero opening & primary chapter anchor)
 * so text motion feels deliberate and cinematic instead of noisy.
 */
export function WordReveal({
  text,
  className = '',
  delay = 0,
  stagger = 0.055,
  as = 'h2',
  immediate = false,
}: WordRevealProps) {
  const Tag = as;

  if (!immediate) {
    // Keep non-hero chapter headings crisp and serene with a subtle single settle
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, ease: APPLE_EASE }}
      >
        <Tag className={className}>{text}</Tag>
      </motion.div>
    );
  }

  const words = text.split(' ');
  return (
    <Tag className={className}>
      <motion.span
        className="inline"
        variants={{
          hidden: {},
          visible: {
            transition: {
              delayChildren: delay,
              staggerChildren: stagger,
            },
          },
        }}
        initial="hidden"
        animate="visible"
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.06em] mr-[0.26em] last:mr-0"
          >
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: '108%', opacity: 0.01 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: { duration: 0.85, ease: APPLE_EASE },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

interface SectionFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Calm structural wrapper — intentionally static so the 6 signature scroll animations
 * command complete visual attention without overwhelming micro-animations.
 */
export function SectionFade({ children, className = '' }: SectionFadeProps) {
  return <div className={className}>{children}</div>;
}

interface MaskImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
}

/**
 * Signature Animation #2: Apple-style clip-path aperture mask reveal + gentle scale settle.
 */
export function MaskImageReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  delay = 0.06,
}: MaskImageRevealProps) {
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial={{ clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.35 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1.15, delay, ease: APPLE_EASE }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.35, delay, ease: APPLE_EASE }}
      />
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
}

export function AnimatedCounter({ target, suffix = '', duration = 1.5 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}
