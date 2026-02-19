"use client";

import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import CountUp from "react-countup";
import Tilt from "react-parallax-tilt";
import { useEffect, useState } from "react";

export default function PremiumHero() {
  const [particles, setParticles] = useState([]);

  // ✅ Hydration-safe particle generation
  useEffect(() => {
    const generated = Array.from({ length: 18 }).map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: 6 + Math.random() * 6,
    }));
    setParticles(generated);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-100 flex items-center">

      {/* ================= PARTICLES ================= */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute w-2 h-2 bg-blue-500 rounded-full opacity-40"
            style={{ top: `${p.top}%`, left: `${p.left}%` }}
            animate={{ y: [0, -80, 0], x: [0, 40, -40, 0] }}
            transition={{ duration: p.duration, repeat: Infinity }}
          />
        ))}
      </div>

      {/* ================= SVG WAVE ================= */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="#2563EB"
            fillOpacity="0.12"
            d="M0,224L80,208C160,192,320,160,480,154.7C640,149,800,171,960,170.7C1120,171,1280,149,1360,138.7L1440,128V320H0Z"
          />
        </svg>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight"
          >
            Discover the Best{" "}
            <span className="text-blue-600">
              <Typewriter
                words={[
                  "Engineering Colleges",
                  "Medical Institutes",
                  "MBA Universities",
                  "Top Schools",
                ]}
                loop
                cursor
                cursorStyle="|"
                typeSpeed={140}
                deleteSpeed={40}
                delaySpeed={1500}
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 text-lg text-gray-600 max-w-xl"
          >
            Compare institutions, explore facilities, and make confident academic decisions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex gap-4"
          >
            <button className="bg-linear-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl shadow-lg cursor-pointer transition">
              Explore Colleges
            </button>
            <button className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition">
              Compare Now
            </button>
          </motion.div>

          {/* ================= STATS ================= */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-12 grid grid-cols-3 gap-6"
          >
            <Stat value={250} label="Colleges" />
            <Stat value={1200} label="Courses" />
            <Stat value={15000} label="Students Guided" />
          </motion.div>
        </div>

        {/* RIGHT – 3D CARD */}
        <div className="hidden md:flex justify-center">
          <Tilt glareEnable glareMaxOpacity={0.25} scale={1.05}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-72"
            >
              <h3 className="text-lg font-semibold text-gray-800">
                Top Rated Institute
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                4.9 ⭐ Ranked Nationwide
              </p>

              <div className="mt-6 flex justify-between text-sm">
                <span className="text-gray-500">Avg Fees</span>
                <span className="font-semibold text-blue-600">₹75K / year</span>
              </div>
            </motion.div>
          </Tilt>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="text-center">
      <h3 className="text-3xl font-bold text-blue-600">
        <CountUp end={value} duration={3} />+
      </h3>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  );
}
