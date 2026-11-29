import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sahil | B.Tech CSE (AI & ML) | Developer Portfolio",
  description:
    "First-year Computer Science & Engineering (AI & ML) student at Newton School of Technology, Pune. Building intelligent systems, exploring modern software engineering, and solving real-world problems.",
  keywords: [
    "Sahil",
    "Portfolio",
    "Newton School of Technology",
    "NST Pune",
    "Python Developer",
    "AI ML",
    "Computer Science",
    "Next.js Portfolio",
    "Three.js",
  ],
  authors: [{ name: "Sahil" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-space-900 font-sans text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
