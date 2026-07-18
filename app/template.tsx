// A Next.js `template` (unlike `layout`) re-mounts on every navigation, so
// wrapping the page in a fade-in gives a subtle, premium transition between
// routes. The animation is CSS-driven, so it's automatically neutralized for
// users who prefer reduced motion (see globals.css). The Navbar lives in the
// layout and stays put — only the page content fades.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-fade-in">{children}</div>;
}
