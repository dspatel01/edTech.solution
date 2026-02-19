"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 px-6 py-16">
      
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
        >
          Get In Touch
        </motion.h1>

        <p className="mt-6 text-gray-600 text-lg">
          Have questions about colleges, admissions, or placements?  
          Our team is here to help you.
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        
        {/* Contact Info Cards */}
        <div className="space-y-6">
          
          <ContactCard
            icon={<Phone />}
            title="Call Us"
            content="+91 98765 43210"
          />

          <ContactCard
            icon={<Mail />}
            title="Email Us"
            content="info@campusconnect.com"
          />

          <ContactCard
            icon={<MapPin />}
            title="Visit Us"
            content="Kanpur, Uttar Pradesh, India"
          />

        </div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 space-y-6 border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-gray-800">
            Send Message
          </h2>

          <div className="grid gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-linear-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-md hover:scale-[1.02] transition"
            >
              Send Message
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}

/* Contact Card Component */
function ContactCard({ icon, title, content }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="flex items-start gap-4 bg-white p-6 rounded-xl shadow-md border border-gray-100"
    >
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white p-3 rounded-lg">
        {icon}
      </div>

      <div>
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-1">{content}</p>
      </div>
    </motion.div>
  );
}
