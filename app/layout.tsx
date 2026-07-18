import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import MotionProvider from "@/components/theme/MotionProvider";

// Self-hosted Inter (downloaded at build, no layout shift, no extra request).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tasks — Organize your day",
  description: "A calm, focused space to plan your tasks with priorities, reminders and deadlines.",
};

// Runs before first paint: applies the saved theme (or the OS preference when
// none is saved) so the very first frame is already correct — no flash of the
// wrong theme. Kept inline + tiny to avoid a blocking request.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

// `canvas` is our app-wide background; `font-sans` pulls in Inter via the
// `--font-inter` variable; `antialiased` smooths text. `min-h-screen` fills
// short pages. `selection` + focus styling live in globals.css. MotionProvider
// centralizes reduced-motion handling for all Framer Motion components.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <MotionProvider>
          <Navbar />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
