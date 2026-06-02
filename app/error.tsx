"use client";

import React, { useState, useEffect } from "react";
import { 
  AlertTriangle, 
  RefreshCw, 
  Database, 
  Key, 
  Play, 
  Sparkles,
  Trophy,
  Target,
  Zap,
  TrendingUp,
  Award,
  ChevronRight
} from "lucide-react";
import HeroTile from "@/components/HeroTile";
import CourseGrid from "@/components/CourseGrid";
import ActivityTile from "@/components/ActivityTile";

// Client-side mock courses to allow 100% interactive review during missing credential fallbacks.
const mockCourses = [
  { id: "1", title: "Advanced TypeScript Patterns", progress: 85, icon_name: "terminal", created_at: "" },
  { id: "2", title: "Responsive Web Architecture", progress: 65, icon_name: "layout", created_at: "" },
  { id: "3", title: "Fullstack Database Systems", progress: 40, icon_name: "database", created_at: "" },
  { id: "4", title: "AI-Agent Engineering with SDKs", progress: 20, icon_name: "cpu", created_at: "" },
  { id: "5", title: "Web Application Optimization", progress: 50, icon_name: "globe", created_at: "" },
  { id: "6", title: "Decentralized APIs & Security", progress: 10, icon_name: "shield", created_at: "" },
];

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  const [isPreviewMock, setIsPreviewMock] = useState(false);

  useEffect(() => {
    // Log the error for internal tracking
    console.error("Dashboard error caught by boundary:", error);
  }, [error]);

  const isMissingCredentials = error.message.includes("MISSING_SUPABASE_CREDENTIALS");

  // If the user clicks "Preview with Mock Data", we render the full interactive dashboard
  if (isPreviewMock) {
    return (
      <div className="flex-grow flex flex-col min-h-screen">
        {/* Developer preview notification bar */}
        <div className="bg-indigo-600/90 text-white px-4 py-2 text-xs font-semibold flex items-center justify-between gap-4 z-20 shadow-md">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 animate-bounce" />
            <span>Developer Sandbox Mode: Visualizing beautiful mock courses and animations.</span>
          </div>
          <button 
            onClick={() => setIsPreviewMock(false)}
            className="px-2.5 py-1 rounded bg-zinc-950/40 hover:bg-zinc-950/60 transition-colors text-[10px] uppercase font-bold border border-white/10"
          >
            Show Connection Error
          </button>
        </div>

        {/* Live Mock Dashboard layout */}
        <main className="flex-grow p-4 md:p-8 lg:p-10 space-y-8 max-w-7xl mx-auto w-full z-10">
          <HeroTile studentName="Intern Candidate" streakDays={15} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-8">
              <CourseGrid courses={mockCourses} />
            </div>

            <aside className="space-y-6 lg:h-full flex flex-col">
              <section className="rounded-3xl border border-white/10 glass-panel p-6 flex flex-col justify-between h-fit relative overflow-hidden bg-mesh-purple">
                <div className="space-y-4">
                  <header className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase">Target Goal</span>
                    <span className="text-xs font-semibold text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded-md border border-pink-500/10">
                      Monthly
                    </span>
                  </header>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold font-outfit text-white">Graduate Module 2</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                      Complete all advanced lessons in fullstack architectures by the end of the month to unlock the verified diploma.
                    </p>
                  </div>
                  <div className="space-y-2 font-sans">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-zinc-500 flex items-center gap-1">
                        <Target className="w-3.5 h-3.5 text-pink-400" />
                        <span>Milestones reached</span>
                      </span>
                      <span className="text-white">4 / 5</span>
                    </div>
                    <div className="h-2 w-full bg-zinc-950/80 rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full animate-pulse" style={{ width: "80%" }} />
                    </div>
                  </div>
                </div>
                <button className="w-full mt-6 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white transition-all duration-200 flex items-center justify-center gap-1.5 group">
                  <span>View Milestones</span>
                  <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </section>

              <section className="rounded-3xl border border-white/10 glass-panel p-6 space-y-4 bg-zinc-950/20">
                <header className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shadow-md">
                    <Trophy className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="text-sm font-bold font-outfit text-white tracking-wide">Recent Badges</h3>
                </header>
                <div className="grid grid-cols-3 gap-3">
                  <div className="flex flex-col items-center p-3 rounded-2xl bg-zinc-900/50 border border-white/5 text-center space-y-1.5 hover:border-amber-500/30 transition-all duration-300 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                      <Zap className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-bold text-zinc-300 font-sans truncate w-full">Speed Demon</span>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-2xl bg-zinc-900/50 border border-white/5 text-center space-y-1.5 hover:border-indigo-500/30 transition-all duration-300 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-bold text-zinc-300 font-sans truncate w-full">Consistent</span>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-2xl bg-zinc-900/50 border border-white/5 text-center space-y-1.5 hover:border-emerald-500/30 transition-all duration-300 group cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-bold text-zinc-300 font-sans truncate w-full">Overachiever</span>
                  </div>
                </div>
              </section>
            </aside>
          </div>

          <ActivityTile />
        </main>
      </div>
    );
  }

  return (
    <main className="flex-grow flex items-center justify-center p-4 md:p-8 lg:p-12 z-10 max-w-4xl mx-auto w-full">
      <section className="w-full rounded-3xl border border-white/10 bg-zinc-950/40 p-6 md:p-10 space-y-8 glass-panel shadow-2xl relative overflow-hidden">
        {/* Animated visual alert backdrop */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

        {/* Warning Indicator */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold font-outfit text-white tracking-wide">
              {isMissingCredentials ? "Supabase Integration Required" : "Supabase Fetch Error"}
            </h1>
            <p className="text-zinc-400 text-sm font-medium font-sans mt-0.5">
              {isMissingCredentials 
                ? "The application requires active Supabase environment variables to retrieve courses data." 
                : "An error occurred while establishing database connection to fetch courses items."}
            </p>
          </div>
        </div>

        {/* Dynamic setup options wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5 font-sans">
          
          {/* Column 1: Env variable configurations */}
          <div className="space-y-4">
            <header className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
              <Key className="w-4 h-4 text-indigo-400" />
              <span>1. Setup environment variables</span>
            </header>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Create a <code className="px-1.5 py-0.5 bg-zinc-900 border border-white/5 rounded text-indigo-300">.env.local</code> file in your root folder and configure the following variables:
            </p>
            <pre className="p-3.5 rounded-xl bg-zinc-950 border border-white/5 text-[11px] text-zinc-300 overflow-x-auto leading-relaxed shadow-inner">
{`NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key`}
            </pre>
          </div>

          {/* Column 2: SQL schemas commands */}
          <div className="space-y-4">
            <header className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider">
              <Database className="w-4 h-4 text-indigo-400" />
              <span>2. Seed database table</span>
            </header>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Run this SQL snippet in your Supabase SQL editor to create and seed the courses schema:
            </p>
            <pre className="p-3.5 rounded-xl bg-zinc-950 border border-white/5 text-[10px] text-zinc-400 overflow-x-auto leading-relaxed max-h-36 overflow-y-auto shadow-inner select-all">
{`create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer default 0 check (progress >= 0 and progress <= 100),
  icon_name text default 'book',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

insert into courses (title, progress, icon_name) values
  ('Advanced TypeScript Patterns', 85, 'terminal'),
  ('Responsive Web Architecture', 65, 'layout'),
  ('Fullstack Database Systems', 40, 'database'),
  ('AI-Agent Engineering with SDKs', 20, 'cpu'),
  ('Web Application Optimization', 50, 'globe');`}
            </pre>
          </div>
        </div>

        {/* Interface Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-white/5">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <RefreshCw className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:rotate-180 transition-transform duration-500" />
            <span>Retry Connection</span>
          </button>

          <button
            onClick={() => setIsPreviewMock(true)}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-xs font-bold text-white shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 border border-indigo-400/20 transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <Play className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
            <span>Preview with Mock Data</span>
          </button>
        </div>
      </section>
    </main>
  );
}
