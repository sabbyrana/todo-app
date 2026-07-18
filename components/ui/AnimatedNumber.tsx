"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

// A number that tweens to its new value whenever `value` changes (e.g. when a
// task is completed). `tabular-nums` upstream keeps the width stable during the
// count so there's no layout shift. Respects prefers-reduced-motion by snapping
// straight to the final value instead of animating.
export function AnimatedNumber({ value, className }: { value: number; className?: string }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => Math.round(v).toString());

  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    // `animate` is a stable import from framer-motion; intentionally omitted
    // from deps because it never changes identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const controls = animate(mv, value, { duration: 0.6, ease: "easeOut" });
    return () => controls.stop();
  }, [value, reduce, mv]);

  return (
    <motion.span className={className}>{text}</motion.span>
  );
}
