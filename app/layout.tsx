import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "EduVault Dashboard | Frontend Intern Challenge",
  description: "A production-ready dark-themed Bento dashboard for tracking personal learning courses, daily streaks, and study activities.",
  keywords: ["Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Supabase", "Bento Grid"],
  authors: [{ name: "Frontend Intern Candidate" }],
};

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${inter.variable} antialiased bg-background-dark text-zinc-100 min-h-screen relative font-sans`}
      >
        {/* Decorative background glows */}
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-dashboard-grid bg-background-dark">
          <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-500/10 blur-[120px] animate-glow-pulse" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-violet-600/5 blur-[100px]" />
        </div>

        {/* Layout Shell */}
        <div className="relative z-10 flex min-h-screen flex-col md:flex-row">
          {/* Global Sidebar Component */}
          <Sidebar />

          {/* Main Content viewport */}
          <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 md:pl-20 lg:pl-64 pb-20 md:pb-0">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
