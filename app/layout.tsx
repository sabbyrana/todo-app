import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "My To-Do App",
  description: "A production-ready To-Do app built with Next.js and Supabase.",
};

// `bg-slate-50` is our app-wide canvas; `antialiased` smooths text.
// `min-h-screen` ensures the background fills short pages too.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
