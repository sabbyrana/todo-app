"use client";

import { motion, useReducedMotion } from "framer-motion";

// Animated, accessible progress track. The fill is a non-transform property
// (width), so prefers-reduced-motion isn't auto-handled by MotionConfig here —
// we check useReducedMotion and snap instead of tweening.
export function ProgressBar({ percent }: { percent: number }) {
  const reduce = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div
      className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Today's completion progress"
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-focus to-success"
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: reduce ? 0 : 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}
