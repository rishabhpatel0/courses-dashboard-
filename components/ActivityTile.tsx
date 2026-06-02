"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Activity, Hourglass, Award, Info } from "lucide-react";
import { motion } from "framer-motion";

interface ActivityDay {
  date: string;
  count: number; // 0 to 4+ representing study lessons completed
  level: 0 | 1 | 2 | 3 | 4;
}

export default function ActivityTile() {
  const [hoveredDay, setHoveredDay] = useState<ActivityDay | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate 24 weeks of simulated calendar activity blocks (168 days)
  const activityData = useMemo(() => {
    const data: ActivityDay[] = [];
    const today = new Date();
    
    // Fill backwards from today for 168 days (24 columns * 7 days)
    for (let i = 167; i >= 0; i--) {
      const day = new Date();
      day.setDate(today.getDate() - i);
      
      // Seed realistic study patterns: higher frequency on weekdays, occasional weekends, some high streak periods
      const dayOfWeek = day.getDay();
      const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
      
      let count = 0;
      let level: 0 | 1 | 2 | 3 | 4 = 0;
      
      if (mounted) {
        // Seed pseudo-random deterministic patterns to match server-rendered markup exactly
        // but populates beautiful realistic variations on the client side on mount
        const seed = (i * 17 + 5) % 100;
        
        if (isWeekend) {
          if (seed > 85) {
            count = 1;
            level = 1;
          } else if (seed > 95) {
            count = 3;
            level = 3;
          }
        } else {
          if (seed > 85) {
            count = 4;
            level = 4;
          } else if (seed > 55) {
            count = 2;
            level = 2;
          } else if (seed > 20) {
            count = 1;
            level = 1;
          }
        }
      }

      data.push({
        date: day.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric"
        }),
        count,
        level
      });
    }
    return data;
  }, [mounted]);

  // Split into columns (weeks of 7 days)
  const columns = useMemo(() => {
    const cols: ActivityDay[][] = [];
    for (let i = 0; i < activityData.length; i += 7) {
      cols.push(activityData.slice(i, i + 7));
    }
    return cols;
  }, [activityData]);

  // Color mapping matching our slate dark theme
  const getLevelColor = (level: number) => {
    switch (level) {
      case 1: return "bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/10";
      case 2: return "bg-indigo-500/40 hover:bg-indigo-500/50 border border-indigo-500/20";
      case 3: return "bg-indigo-500/70 hover:bg-indigo-500/80 border border-indigo-400/20";
      case 4: return "bg-indigo-400 hover:bg-indigo-300 border border-indigo-300/30 shadow-[0_0_8px_rgba(99,102,241,0.4)]";
      default: return "bg-white/2 hover:bg-white/5 border border-white/[0.03]";
    }
  };

  // Month header helper to label seasons

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: 0.3 
      }}
      id="activity"
      className="rounded-3xl border border-white/10 glass-panel p-6 shadow-xl flex flex-col xl:flex-row gap-6 relative overflow-hidden bg-mesh-card"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Stats Block (Aside panel next to contribution chart) */}
      <aside className="xl:w-64 space-y-4 shrink-0 flex flex-col justify-between">
        <div className="space-y-3">
          <header className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shadow-md shadow-indigo-500/5">
              <Activity className="w-4.5 h-4.5" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-outfit text-white tracking-wide">
                Study Activity
              </h2>
              <p className="text-[10px] text-zinc-500 font-sans tracking-wide">Consistency stats over 24 weeks</p>
            </div>
          </header>

          <p className="text-xs text-zinc-400 font-sans">
            You completed <span className="text-white font-bold">142 topics</span> and finished 3 course syllabus pathways. Keep it up!
          </p>
        </div>

        {/* Highlight Stats list */}
        <div className="grid grid-cols-2 xl:grid-cols-1 gap-3 py-3 border-y border-white/5 font-sans">
          <div className="flex items-center gap-3">
            <Hourglass className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
            <div>
              <p className="text-[10px] text-zinc-500 font-semibold tracking-wider uppercase">Active Study</p>
              <p className="text-sm font-bold text-white font-outfit">48.5 hrs</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Award className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-[10px] text-zinc-500 font-semibold tracking-wider uppercase">Completion Rate</p>
              <p className="text-sm font-bold text-white font-outfit">94.2%</p>
            </div>
          </div>
        </div>

        {/* Mini progress tracker */}
        <div className="space-y-1.5 font-sans">
          <div className="flex justify-between text-[10px] text-zinc-400 font-semibold">
            <span>Weekly study target</span>
            <span className="text-indigo-400">80% reached</span>
          </div>
          <div className="h-1.5 w-full bg-zinc-950/80 rounded-full overflow-hidden border border-white/5">
            <div className="h-full bg-indigo-500 rounded-full" style={{ width: "80%" }} />
          </div>
        </div>
      </aside>

      {/* Contribution Calendar Area */}
      <div className="flex-1 flex flex-col justify-between overflow-x-auto min-w-0 pr-1">
        {/* Month headers list */}
        <div className="flex justify-between text-[9px] text-zinc-500 font-bold tracking-wider font-sans mb-2 px-6">
          <span>Dec</span>
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Days indicators */}
          <div className="flex flex-col justify-between h-28 text-[9px] font-bold text-zinc-600 font-sans tracking-wide shrink-0">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
          </div>

          {/* Grid Blocks Container */}
          <div className="flex-1 grid grid-flow-col auto-cols-max gap-1">
            {columns.map((column, colIdx) => (
              <div key={colIdx} className="grid grid-rows-7 gap-1">
                {column.map((day, rowIdx) => (
                  <motion.div
                    key={`${colIdx}-${rowIdx}`}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 15,
                      delay: 0.1 + (colIdx * 0.015) + (rowIdx * 0.01)
                    }}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                    className={`w-3.5 h-3.5 rounded-sm cursor-pointer transition-all duration-150 ${getLevelColor(day.level)}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Legend bar */}
        <footer className="flex items-center justify-between mt-4 text-[9px] text-zinc-500 font-sans font-medium px-6">
          {/* Hover tooltips rendering */}
          <div className="flex items-center gap-1.5 h-4 min-w-44 text-zinc-400 font-semibold bg-zinc-900/60 border border-white/5 px-2.5 py-0.5 rounded-md">
            <Info className="w-3.5 h-3.5 text-indigo-400" />
            <span>
              {hoveredDay 
                ? `${hoveredDay.count === 0 ? "No" : hoveredDay.count} ${hoveredDay.count === 1 ? "lesson" : "lessons"} completed on ${hoveredDay.date}`
                : "Hover squares for study history"
              }
            </span>
          </div>

          <div className="flex items-center gap-1 font-semibold">
            <span>Less</span>
            <span className="w-2.5 h-2.5 rounded-[2px] bg-white/2 border border-white/[0.03]" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-500/20 border border-indigo-500/10" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-500/40 border border-indigo-500/20" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-500/70 border border-indigo-400/20" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-indigo-400 border border-indigo-300/30" />
            <span>More</span>
          </div>
        </footer>
      </div>
    </motion.section>
  );
}
