import { forwardRef } from "react";

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

// Shared text input: 56px-feel rhythm, soft blue focus glow, optional inline
// icon, placeholder at gray-400 (ink-300). Reused by the task form and auth.
const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { iconLeft, iconRight, className = "", ...props },
  ref,
) {
  return (
    <div className="relative flex w-full items-center">
      {iconLeft && (
        <span className="pointer-events-none absolute left-3.5 flex text-ink-300">
          {iconLeft}
        </span>
      )}
      <input
        ref={ref}
        className={[
          "w-full rounded-field border border-line bg-surface py-3 text-[15px] text-ink",
          "placeholder:text-ink-300 transition duration-200 outline-none",
          "hover:border-ink-300",
          "focus:border-focus focus:shadow-glow",
          iconLeft ? "pl-11 pr-4" : "px-4",
          iconRight ? "pr-11" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {iconRight && (
        <span className="pointer-events-none absolute right-3.5 flex text-ink-300">
          {iconRight}
        </span>
      )}
    </div>
  );
});

export default TextField;
