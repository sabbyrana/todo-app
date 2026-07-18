"use client";

import { motion, AnimatePresence } from "framer-motion";

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  size?: number;
}

// Animated circular "mark complete" control. The checkmark draws itself in
// and the disc gives a soft pop; unticking reverses cleanly.
export default function Checkbox({ checked, onChange, label, size = 24 }: CheckboxProps) {
  return (
    <motion.button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      whileTap={{ scale: 0.88 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className={[
        "relative flex flex-none items-center justify-center rounded-full border-2 transition-colors duration-200 outline-none",
        checked
          ? "border-success bg-success text-white"
          : "border-line text-transparent hover:border-ink-300 hover:bg-muted",
      ].join(" ")}
      style={{ width: size, height: size }}
    >
      {/* Pulse ring on the moment of completion. */}
      <AnimatePresence>
        {checked && (
          <motion.span
            key="ring"
            initial={{ scale: 0.9, opacity: 0.6 }}
            animate={{ scale: 1.7, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 rounded-full bg-success/40"
          />
        )}
      </AnimatePresence>

      <svg
        viewBox="0 0 24 24"
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        fill="none"
        stroke="currentColor"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d="M5 13l4 4L19 7"
          initial={false}
          animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        />
      </svg>
    </motion.button>
  );
}
