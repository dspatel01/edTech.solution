"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import { useEffect, useState } from "react";

export default function TopBar() {
  const announcements = [
    "🎓 Admissions Open for 2026 Batch",
    "🔥 Explore Top Engineering Colleges",
    "📢 New Blogs Updated Weekly",
    "💼 Placement Assistance Available",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % announcements.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 w-full z-50 bg-linear-to-r from-indigo-600 to-purple-600 text-white text-xs md:text-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 h-10">
        
        {/* Left Contact Info */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-1">
            <Phone size={14} />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-1">
            <Mail size={14} />
            <span>info@campusconnect.com</span>
          </div>
        </div>

        {/* Center Sliding Text */}
        <div className="flex-1 text-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="font-medium"
            >
              {announcements[index]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Side */}
        <div className="hidden md:block text-xs opacity-90">
          🌐 Trusted by 10,000+ Students
        </div>
      </div>
    </div>
  );
}
