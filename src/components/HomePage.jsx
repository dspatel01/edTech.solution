"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HomePage() {
  return (
    <section className="relative min-h-6 flex items-center px-6 overflow-hidden">
      
      {/* Background Glow Effects */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[300px]  blur-3xl rounded-full"></div>
      <div className="absolute -bottom-32 -right-32 w-[500px] h-[300px] opacity-20 blur-3xl rounded-full"></div>

      <div className="relative max-w-6xl mx-auto text-center md:text-left grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
          >
            <span className=" bg-clip-text text-transparent">
              Shaping Careers.
            </span>
            <br />
            <span className="text-gray-800">Building Futures.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-6 text-gray-600 text-lg leading-relaxed"
          >
            Choosing the right MBA or PGDM college can be confusing.  
            At <span className="font-semibold text-indigo-600">Etymology Edtech Solutions Pvt. Ltd.</span>,  
            we help students make the right academic and career decisions with confidence.
          </motion.p>

          {/* Experience Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 inline-block bg-white shadow-md px-5 py-3 rounded-full text-sm font-medium border border-indigo-100"
          >
            🎓 4 Years of Experience • 1000+ Successful Admissions
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            {/* <Link
              href="/contact"
              className="px-6 py-3 rounded-full  text-white font-semibold shadow-lg hover:scale-105 transition"
            >
              Book Free Counselling
            </Link>

            <Link
              href="/contact"
              className="px-6 py-3 rounded-full border border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-50 transition"
            >
              Talk to an Expert
            </Link> */}
          </motion.div>
        </div>

        {/* Right Side Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hidden md:block"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Why Choose Us?
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li>✔ Personalized Career Guidance</li>
              <li>✔ Trusted MBA & PGDM Counselling</li>
              <li>✔ Transparent Admission Process</li>
              <li>✔ Expert Mentorship Support</li>
            </ul>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
