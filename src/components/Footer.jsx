"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-24 bg-gradient-to-br from-indigo-700 via-purple-700 to-indigo-900 text-gray-200 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500 opacity-20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500 opacity-20 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* Brand Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4">
            CampusConnect
          </h2>
          <p className="text-sm leading-relaxed text-gray-300">
            Discover top colleges, compare courses, and explore your future career path with confidence.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            {[Facebook, Instagram, Twitter].map((Icon, index) => (
              <div
                key={index}
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition cursor-pointer"
              >
                <Icon size={18} />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <FooterLink href="/" label="Home" />
            <FooterLink href="/colleges" label="Colleges" />
            <FooterLink href="/compare" label="Compare" />
            <FooterLink href="/contact" label="Contact" />
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold mb-4">Resources</h3>
          <ul className="space-y-3 text-sm">
            <FooterLink href="#" label="Admission Guide" />
            <FooterLink href="#" label="Scholarships" />
            <FooterLink href="/blogs" label="Blog" />
            <FooterLink href="#" label="FAQs" />
          </ul>
        </div>

        {/* Newsletter + Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Stay Connected</h3>

          <div className="space-y-3 text-sm mb-6">
            <div className="flex items-center gap-2">
              <Mail size={16} />
              support@campusconnect.com
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} />
              +91 98765 43210
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              Kanpur, India
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex items-center bg-white/10 rounded-lg overflow-hidden">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-3 py-2 bg-transparent text-sm outline-none placeholder-gray-300"
            />
            <button className="bg-white text-indigo-700 px-4 py-2 text-sm font-semibold hover:bg-gray-200 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative text-center text-sm py-6 border-t border-white/10 bg-black/20 backdrop-blur-md">
        © {new Date().getFullYear()} CampusConnect. All rights reserved.
      </div>
    </footer>
  );
}

/* Footer Link Component */
function FooterLink({ href, label }) {
  return (
    <li>
      <Link
        href={href}
        className="hover:text-white transition duration-300 relative group"
      >
        {label}
        <span className="absolute left-0 -bottom-1 h-px w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
      </Link>
    </li>
  );
}
