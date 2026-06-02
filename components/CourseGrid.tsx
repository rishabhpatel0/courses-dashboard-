"use client";

import React from "react";
import { Course } from "@/types";
import CourseCard from "./CourseCard";
import { BookOpen } from "lucide-react";
import { motion } from "framer-motion";

interface CourseGridProps {
  courses: Course[];
}

export default function CourseGrid({ courses }: CourseGridProps) {
  if (!courses || courses.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full flex flex-col items-center justify-center py-16 px-6 rounded-2xl glass-panel border border-white/5 text-center space-y-4 bg-zinc-950/20"
      >
        <div className="w-16 h-16 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-500 shadow-inner">
          <BookOpen className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold font-outfit text-white">No active courses</h3>
          <p className="text-zinc-500 text-sm max-w-md">
            You are not enrolled in any learning courses yet. Start your educational journey by browsing the syllabus catalogue!
          </p>
        </div>
        <button className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-500 border border-indigo-400/20 shadow-md shadow-indigo-600/10 transition-all duration-200">
          Explore Syllabus
        </button>
      </motion.div>
    );
  }

  return (
    <section className="space-y-4">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-6 bg-indigo-500 rounded-full" />
          <h2 className="text-xl font-bold font-outfit text-white tracking-wide">
            Your Courses
          </h2>
        </div>
        <span className="text-xs font-semibold text-zinc-500 bg-zinc-900/60 border border-white/5 px-2.5 py-1 rounded-lg">
          {courses.length} enrolled
        </span>
      </header>

      {/* Responsive Bento Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, idx) => (
          <CourseCard key={course.id} course={course} index={idx} />
        ))}
      </div>
    </section>
  );
}
