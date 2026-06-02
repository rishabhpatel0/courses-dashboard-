"use client";

import React, { useState, useEffect } from "react";
import { Flame, Calendar, Trophy, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface HeroTileProps {
  studentName?: string;
  streakDays?: number;
}

export default function HeroTile({ 
  studentName = "Alex", 
  streakDays = 12 
}: HeroTileProps) {
  const [currentDate, setCurrentDate] = useState<string>("");

  useEffect(() => {
    setCurrentDate(
      new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    );
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        type: "spring", 
        stiffness: 100, 
        damping: 15,
        delay: 0.1 
      }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-mesh-purple p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl shadow-purple-950/15"
    >
      {/* Absolute glow filter highlights */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-12 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Welcome Greetings text area */}
      <div className="relative z-10 flex-1 space-y-3">
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-300"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Summer Semester 2026</span>
        </motion.div>
        
        <header className="space-y-1">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl font-extrabold tracking-tight font-outfit text-white"
          >
            Welcome back, <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">{studentName}</span> 👋
          </motion.h1>
          <p className="text-zinc-400 text-sm md:text-base font-medium font-sans">
            Ready to crush your learning targets today? You are in the top 5% of active students.
          </p>
        </header>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-2 text-xs text-zinc-500 font-sans"
        >
          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
          <span>{currentDate}</span>
        </motion.div>
      </div>

      {/* Streak Tracker Bento Item */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 120,
          damping: 14,
          delay: 0.4 
        }}
        className="relative z-10 shrink-0 md:min-w-64 glass-panel-interactive border border-white/10 rounded-2xl p-5 flex items-center justify-between gap-4 bg-zinc-950/40"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-zinc-500 tracking-wider uppercase font-sans">Daily Streak</p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-outfit text-white tracking-tight">{streakDays}</span>
            <span className="text-sm font-semibold text-zinc-400 font-sans">days</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold font-sans">
            <Trophy className="w-3.5 h-3.5" />
            <span>Next reward in 3 days</span>
          </div>
        </div>

        {/* Pulsing Flame graphic */}
        <div className="relative">
          <motion.div 
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-[-6px] bg-gradient-to-tr from-amber-500 to-orange-600 rounded-full blur-md"
          />
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/25 relative z-10 border border-white/20">
            <Flame className="w-7 h-7 text-white fill-white/10" />
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
