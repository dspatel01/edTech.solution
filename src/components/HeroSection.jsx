"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

const HeroSection = () => {
  return (
     <section className="relative overflow-hidden bg-linear-to-br from-blue-50 via-white to-indigo-50 min-h-screen flex items-center">

      {/* Floating Background Blur */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-400/30 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div className="z-10">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold leading-tight text-gray-800"
          >
            Discover the{" "}
            <span className="text-blue-600">
              Perfect College
            </span>{" "}
            for Your Future
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-6 text-gray-600 text-lg"
          >
            Compare courses, explore facilities, and choose the best
            institution with confidence.
          </motion.p>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-8 bg-white shadow-xl rounded-2xl p-3 flex items-center gap-3 max-w-lg"
          >
            <Search className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by college, city, or course..."
              className="flex-1 outline-none text-gray-700"
            />
            <button className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700 transition">
              Search
            </button>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 flex gap-4"
          >
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg">
              Explore Colleges
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition">
              Compare Now
            </button>
          </motion.div>
        </div>

        {/* Right Side Floating Cards */}
        <div className="relative hidden md:block">

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute top-0 right-10 bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6 w-64"
          >
            <h3 className="font-semibold text-gray-800">
              Top Rated College
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              4.8 ⭐ Engineering Institute
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute bottom-0 left-0 bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-6 w-64"
          >
            <h3 className="font-semibold text-gray-800">
              Affordable Fees
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Starting from ₹75,000/year
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default HeroSection
