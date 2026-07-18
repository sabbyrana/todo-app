"use client";

import { motion } from "framer-motion";
import { CheckCircleIcon } from "@/components/ui/icons";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ProgressBar } from "./ProgressBar";

interface ProgressCardProps {
  completed: number;
  total: number;
  percent: number;
}

export function ProgressCard({ completed, total, percent }: ProgressCardProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Today's progress"
      className="rounded-card border border-line bg-surface p-6 shadow-sm"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-field bg-success-soft text-success-strong">
            <CheckCircleIcon className="h-5 w-5" />
          </span>
          <h2 className="text-base font-semibold text-ink">Today&rsquo;s Progress</h2>
        </div>
        {/* Big percentage mirrors the bar; also tweens on change. */}
        <span className="text-2xl font-extrabold tracking-tight tabular-nums text-success-strong">
          <AnimatedNumber value={percent} />%
        </span>
      </div>

      <div className="mt-4">
        <ProgressBar percent={percent} />
      </div>

      <p className="mt-3 text-sm text-ink-400">
        <span className="font-semibold text-ink">
          <AnimatedNumber value={completed} /> of {total} tasks
        </span>{" "}
        completed
      </p>
    </motion.section>
  );
}
