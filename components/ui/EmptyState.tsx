"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { InboxIcon } from "./icons";

interface EmptyStateProps {
  title: string;
  subtitle: string;
  icon?: ReactNode;
  children?: ReactNode;
}

// Premium empty state: a floating gradient illustration, a clear title, a
// supportive subtitle, and an optional call-to-action slot.
export default function EmptyState({ title, subtitle, icon, children }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex flex-col items-center justify-center px-6 py-16 text-center"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-muted to-line text-ink-300 shadow-sm"
      >
        {icon ?? <InboxIcon className="h-9 w-9" strokeWidth={1.6} />}
      </motion.div>
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-ink-400">{subtitle}</p>
      {children && <div className="mt-6 animate-bounce-x">{children}</div>}
    </motion.div>
  );
}
