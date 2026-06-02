"use client";

import React, { useState, useEffect } from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  Activity, 
  User, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  GraduationCap
} from "lucide-react";
import { motion } from "framer-motion";

interface SidebarItem {
  id: string;
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  href: string;
}

const sidebarItems: SidebarItem[] = [
  { id: "dashboard", name: "Dashboard", icon: LayoutDashboard, href: "#dashboard" },
  { id: "courses", name: "My Courses", icon: BookOpen, href: "#courses" },
  { id: "activity", name: "Activity", icon: Activity, href: "#activity" },
  { id: "profile", name: "Profile", icon: User, href: "#profile" },
  { id: "settings", name: "Settings", icon: Settings, href: "#settings" },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("dashboard");

  // Keep track of section hashes to update active tab when scrolling
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      const found = sidebarItems.find(item => item.id === hash);
      if (found) {
        setActiveItem(found.id);
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    // Initial check
    handleHashChange();

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const selectTab = (id: string) => {
    setActiveItem(id);
    // We can also trigger a smooth scroll or update state
  };

  return (
    <>
      {/* DESKTOP & TABLET SIDEBAR */}
      <aside 
        className={`hidden md:flex flex-col fixed top-0 left-0 h-screen glass-panel z-40 transition-all duration-300 ease-in-out border-r border-white/10 md:w-20 lg:flex
          ${isCollapsed ? "w-20 lg:w-20" : "w-64 lg:w-64"}
        `}
      >
        {/* Header/Logo */}
        <div className="h-20 flex items-center justify-between px-5 border-b border-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-lg font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent truncate font-sans tracking-wide"
              >
                EduVault
              </motion.span>
            )}
          </div>

          {/* Collapse Toggle for Desktop (hidden on tablet, only shows on large screens) */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 items-center justify-center hover:bg-zinc-800 hover:border-indigo-500/50 text-zinc-400 hover:text-white transition-colors duration-200"
            aria-label="Toggle Sidebar"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => selectTab(item.id)}
                className={`relative flex items-center gap-4 py-3.5 px-4 rounded-xl group transition-colors duration-200 outline-none
                  ${isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"}
                `}
              >
                {/* Active Background Pill using layoutId */}
                {isActive && (
                  <motion.div
                    layoutId="activePillDesktop"
                    className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-violet-500/10 border-l-2 border-indigo-500 rounded-xl"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                <div className={`relative z-10 shrink-0 transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-indigo-400" : ""}`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Hide text on collapsed state and force hide on medium screens (tablet) to satisfy "Icon-only tablet mode" */}
                <span className={`relative z-10 text-sm font-medium tracking-wide transition-all duration-300 font-sans truncate
                  ${isCollapsed ? "opacity-0 w-0 pointer-events-none hidden lg:hidden" : "opacity-100 w-auto inline-block lg:inline-block"}
                  md:hidden
                `}>
                  {item.name}
                </span>

                {/* Collapsed Tooltip (Tablet and Collapsed Desktop) */}
                {(isCollapsed || isActive) && (
                  <div className="absolute left-full ml-4 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-white/10 text-xs font-medium text-zinc-300 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 shadow-xl hidden md:block lg:group-hover:block lg:group-hover:opacity-100 lg:hidden lg:group-hover:inline-block">
                    {item.name}
                  </div>
                )}
              </a>
            );
          })}
        </nav>

        {/* Footer info */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-indigo-400">ST</span>
            </div>
            {!isCollapsed && (
              <div className="hidden lg:block truncate">
                <p className="text-xs font-semibold text-zinc-200 truncate">Alex Student</p>
                <p className="text-[10px] text-zinc-500 truncate">alex@eduvault.io</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 glass-panel border-t border-white/10 flex items-center justify-around px-4 z-50 shadow-2xl">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => selectTab(item.id)}
              className="relative flex flex-col items-center justify-center w-12 h-12 rounded-xl text-zinc-400 hover:text-white transition-colors duration-200"
            >
              {/* Active Indicator Bubble using layoutId */}
              {isActive && (
                <motion.div
                  layoutId="activeBubbleMobile"
                  className="absolute inset-0 bg-indigo-500/10 border-t border-indigo-500/30 rounded-xl"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}

              <div className={`relative z-10 ${isActive ? "text-indigo-400" : ""}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="relative z-10 text-[9px] font-medium mt-1 truncate">
                {item.name.split(" ")[0]}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
