"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Centralizes Framer Motion settings for the whole app. `reducedMotion="user"`
// makes every motion component automatically respect the OS
// `prefers-reduced-motion` setting (transforms are dropped, opacity kept),
// so we don't have to thread that check through every animated component.
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
