"use client";

import React from "react";
import { Course } from "@/types";
import { 
  Code, 
  Terminal, 
  Database, 
  Layout, 
  Cpu, 
  BookOpen, 
  LineChart, 
  Shield, 
  Globe, 
  Server,
  ArrowUpRight,
  Clock,
  Layers
} from "lucide-react";
import { motion } from "framer-motion";

// High-performance static map for dynamic Lucide Icons.
// Prevents dynamic loading bundles and eliminates layout shifts.
export const iconMap: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  code: Code,
  terminal: Terminal,
  database: Database,
  layout: Layout,
  cpu: Cpu,
  book: BookOpen,
  chart: LineChart,
  shield: Shield,
  globe: Globe,
  server: Server
};

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  // Safe lookup for the Lucide Icon component
  const IconComponent = iconMap[course.icon_name.toLowerCase()] || BookOpen;

  // Render varying mesh layers to give the bento grid organic visual richness
  const meshClass = index % 3 === 0 
    ? "bg-mesh-cyan" 
    : index % 3 === 1 
      ? "bg-mesh-purple" 
      : "bg-mesh-card";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay: index * 0.1 
      }}
      whileHover={{ scale: 1.02 }}
      transition-hover={{ 
        type: "spring", 
        stiffness: 300, 
        damping: 20 
      }}
      className={`relative overflow-hidden rounded-2xl glass-panel-interactive p-6 flex flex-col justify-between min-h-56 shadow-lg shadow-zinc-950/20 group cursor-pointer ${meshClass}`}
    >
      {/* Decorative top hover light element */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/0 to-transparent group-hover:via-indigo-500/50 transition-all duration-500" />
      <div className="absolute -top-12 -right-12 w-28 h-28 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors duration-300" />

      {/* Card Header Section */}
      <header className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-indigo-400 group-hover:text-indigo-300 group-hover:border-indigo-500/30 transition-all duration-300 shadow-md">
            <IconComponent className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
          </div>
          <div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-zinc-500 tracking-widest uppercase font-sans">
              <Layers className="w-2.5 h-2.5 text-indigo-500" />
              <span>Module {index + 1}</span>
            </span>
            <h3 className="text-base font-bold font-outfit text-white tracking-wide mt-0.5 line-clamp-1 group-hover:text-indigo-300 transition-colors duration-200">
              {course.title}
            </h3>
          </div>
        </div>

        <div className="w-7 h-7 rounded-lg bg-zinc-900/60 border border-white/5 flex items-center justify-center text-zinc-500 group-hover:text-white group-hover:border-white/10 transition-all duration-200 shrink-0">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </header>

      {/* Progress tracking sector */}
      <section className="relative z-10 space-y-3.5 mt-6">
        <div className="flex items-center justify-between text-xs font-semibold font-sans">
          <span className="text-zinc-500">Progress</span>
          <span className="text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/10">
            {course.progress}%
          </span>
        </div>

        {/* Progress Bar Container */}
        <div className="relative h-2 w-full bg-zinc-900/80 rounded-full overflow-hidden border border-white/5">
          {/* Animated Spring fill indicator */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${course.progress}%` }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
              delay: index * 0.1 + 0.3
            }}
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 via-indigo-400 to-violet-500 rounded-full"
          />
        </div>
      </section>

      {/* Footer Area */}
      <footer className="relative z-10 flex items-center justify-between pt-4 mt-4 border-t border-white/5 text-[10px] text-zinc-500 font-sans font-medium">
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          <span>Active 2h ago</span>
        </div>
        <span className="hover:text-zinc-400 transition-colors duration-150">Open Syllabus</span>
      </footer>
    </motion.article>
  );
}
