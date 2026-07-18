interface AvatarProps {
  email?: string | null;
  size?: number;
}

// Initial-based avatar. We only have the user's email, so we show the first
// letter of the local part inside a soft gradient disc.
export default function Avatar({ email, size = 36 }: AvatarProps) {
  const initial = (email?.trim().charAt(0) || "U").toUpperCase();
  return (
    <span
      className="flex flex-none items-center justify-center rounded-full bg-gradient-to-br from-ink to-ink-600 font-semibold text-on-primary shadow-sm ring-2 ring-surface"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
      aria-hidden="true"
    >
      {initial}
    </span>
  );
}
