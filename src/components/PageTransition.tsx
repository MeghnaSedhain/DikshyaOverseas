import React from 'react';
import { motion } from 'framer-motion';
import { APPLE_EASE } from './MotionPrimitives';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.42, ease: APPLE_EASE }}
      className="min-h-screen will-change-transform"
    >
      {children}
    </motion.div>
  );
}
