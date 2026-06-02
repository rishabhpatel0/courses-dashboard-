import React from "react";
import { createClient } from "@/lib/supabase/server";
import HeroTile from "@/components/HeroTile";
import CourseGrid from "@/components/CourseGrid";
import ActivityTile from "@/components/ActivityTile";
import { 
  Trophy, 
  Target, 
  Zap, 
  TrendingUp, 
  Award,
  ChevronRight
} from "lucide-react";
import { Course } from "@/types";

// Force Next.js 15 to run this page dynamically on every request to process cookie headers
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let courses: Course[] = [];

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      throw error;
    }
    courses = data || [];
  } catch (err: unknown) {
    // If Supabase is unconfigured or offline, throw the error
    // so Next.js intercepts it and displays our beautiful error.tsx boundary
    throw err;
  }

  return (
    <main className="flex-grow p-4 md:p-8 lg:p-10 space-y-8 max-w-7xl mx-auto w-full z-10">
      {/* Top Banner: Hero Tile */}
      <HeroTile studentName="Alex" streakDays={12} />

      {/* Main Grid: Bento Arrangement */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Section: Course Grid (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2 space-y-8">
          <CourseGrid courses={courses} />
        </div>

        {/* Right Section: Mini bento panel (Spans 1 column on desktop) */}
        <aside className="space-y-6 lg:h-full flex flex-col">
          {/* Target Milestone Tile */}
          <section className="rounded-3xl border border-white/10 glass-panel p-6 flex flex-col justify-between h-fit relative overflow-hidden bg-mesh-purple">
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />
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

              {/* Goal metrics progress bar */}
              <div className="space-y-2 font-sans">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-zinc-500 flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 text-pink-400" />
                    <span>Milestones reached</span>
                  </span>
                  <span className="text-white">4 / 5</span>
                </div>
                <div className="h-2 w-full bg-zinc-950/80 rounded-full overflow-hidden border border-white/5">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full" style={{ width: "80%" }} />
                </div>
              </div>
            </div>

            <button className="w-full mt-6 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-white transition-all duration-200 flex items-center justify-center gap-1.5 group">
              <span>View Milestones</span>
              <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </section>

          {/* Achievement Badges Tile */}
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

      {/* Full Width Activity Track Block */}
      <ActivityTile />
    </main>
  );
}
