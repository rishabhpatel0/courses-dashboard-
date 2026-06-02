import React from "react";

export default function DashboardLoading() {
  return (
    <div className="flex-grow p-4 md:p-8 lg:p-10 space-y-8 max-w-7xl mx-auto w-full z-10 animate-pulse">
      {/* 1. Hero Card Skeleton */}
      <div className="h-56 md:h-48 w-full rounded-3xl border border-white/5 bg-zinc-950/40 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-4 flex-1 w-full">
          <div className="h-6 w-36 rounded-md skeleton-shimmer" />
          <div className="h-10 w-2/3 rounded-lg skeleton-shimmer" />
          <div className="h-4 w-1/3 rounded-md skeleton-shimmer" />
        </div>
        <div className="h-24 w-full md:w-64 rounded-2xl bg-zinc-900/50 border border-white/5 shrink-0 skeleton-shimmer" />
      </div>

      {/* 2. Main Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left: Courses Grid Skeletons (Spans 2 columns) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-6 bg-zinc-800 rounded-full" />
              <div className="h-6 w-28 rounded-md skeleton-shimmer" />
            </div>
            <div className="h-6 w-20 rounded-md skeleton-shimmer" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className="h-56 rounded-2xl bg-zinc-950/40 border border-white/5 p-6 flex flex-col justify-between skeleton-shimmer"
              />
            ))}
          </div>
        </div>

        {/* Right: Side Panel Skeletons (Spans 1 column) */}
        <aside className="space-y-6">
          {/* Milestone Target Card Skeleton */}
          <div className="h-64 rounded-3xl border border-white/5 bg-zinc-950/40 p-6 flex flex-col justify-between skeleton-shimmer" />
          
          {/* Recent Badges Skeleton */}
          <div className="h-40 rounded-3xl border border-white/5 bg-zinc-950/40 p-6 space-y-4 skeleton-shimmer" />
        </aside>
      </div>

      {/* 3. Activity Tracker Skeleton */}
      <div className="h-64 rounded-3xl border border-white/5 bg-zinc-950/40 p-6 skeleton-shimmer" />
    </div>
  );
}
