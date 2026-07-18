"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import type { ReactNode } from "react";

// Visual tone per card. Chip = soft tinted icon background; value = the color
// of the big number. "slate" stays neutral (no strong color) so it reads as a
// calm baseline next to the colored metric cards.
const TONES = {
  slate: { chip: "bg-muted text-ink-500", value: "text-ink" },
  green: { chip: "bg-success-soft text-success-strong", value: "text-success-strong" },
  blue: { chip: "bg-focus/10 text-focus", value: "text-focus" },
  red: { chip: "bg-danger-soft text-danger-strong", value: "text-danger-strong" },
} as const;

export type CardTone = keyof typeof TONES;

interface SummaryCardProps {
  label: string;
  value: number;
  subtitle: string;
  tone: CardTone;
  icon: ReactNode;
  index: number;
}

function SummaryCardBase({ label, value, subtitle, tone, icon, index }: SummaryCardProps) {
  const t = TONES[tone];
  return (
    // Entrance: fade + slide up, staggered. Hover: lift 3px (handled by Framer
    // so it composes with the entrance transform) + deepen the shadow via CSS.
    // `whileHover` y is dropped automatically under prefers-reduced-motion.
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className="group rounded-card border border-line bg-surface p-6 shadow-sm outline-none transition-shadow duration-200 hover:shadow-md"
      role="group"
      aria-label={`${label} — ${subtitle}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-3">
          <span className="text-sm font-medium text-ink-400">{label}</span>
          <span className={`text-4xl font-extrabold tracking-tight tabular-nums ${t.value}`}>
            <AnimatedNumber value={value} />
          </span>
          <span className="text-xs text-ink-300">{subtitle}</span>
        </div>
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-field ${t.chip}`}
        >
          {icon}
        </span>
      </div>
    </motion.div>
  );
}

// Memoized so a card only re-renders when its own value/label/tone changes —
// toggling one task shouldn't repaint the others.
export const SummaryCard = memo(SummaryCardBase);
