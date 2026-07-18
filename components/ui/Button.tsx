"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { SpinnerIcon } from "./icons";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref" | "children"> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
}

const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-on-primary shadow-sm hover:brightness-95 dark:hover:brightness-110",
  secondary: "bg-surface text-ink border border-line hover:bg-muted",
  ghost: "bg-transparent text-ink-400 hover:bg-muted hover:text-ink",
  danger: "bg-danger text-white shadow-sm hover:brightness-95 dark:bg-danger-strong",
};

// Heights are 8px-based; md/lg/xl meet the 44px minimum touch target.
const SIZES: Record<Size, string> = {
  sm: "h-10 px-3.5 text-sm gap-1.5",
  md: "h-11 px-4 text-[15px] gap-2",
  lg: "h-12 px-5 text-base gap-2",
  xl: "h-14 px-6 text-[15px] gap-2",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    iconLeft,
    iconRight,
    disabled,
    className = "",
    children,
    ...props
  },
  ref,
) {
  const isDisabled = disabled || loading;
  return (
    <motion.button
      ref={ref}
      // Lift + subtle scale on hover; press feedback on tap.
      whileHover={isDisabled ? undefined : { y: -1, scale: 1.02 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={[
        "inline-flex select-none items-center justify-center rounded-field font-medium",
        "transition-colors duration-200 outline-none",
        "disabled:cursor-not-allowed disabled:opacity-50",
        VARIANTS[variant],
        SIZES[size],
        fullWidth ? "w-full" : "",
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <SpinnerIcon className="h-4 w-4 animate-spin" />
      ) : (
        iconLeft && <span className="shrink-0">{iconLeft}</span>
      )}
      {children}
      {!loading && iconRight && <span className="shrink-0">{iconRight}</span>}
    </motion.button>
  );
});

export default Button;
