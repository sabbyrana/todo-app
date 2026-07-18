import { CheckIcon } from "./icons";

interface LogoProps {
  size?: number;
  className?: string;
}

// Brand mark: a rounded square with a soft gradient and a check. Used in the
// navbar and the auth card.
export default function Logo({ size = 36, className = "" }: LogoProps) {
  return (
    <span
      className={`flex flex-none items-center justify-center rounded-[12px] bg-gradient-to-br from-ink to-ink-600 text-on-primary shadow-sm ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <CheckIcon className="h-[55%] w-[55%]" strokeWidth={3} />
    </span>
  );
}
