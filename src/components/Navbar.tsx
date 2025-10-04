"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const links = ["home", "about", "skills", "projects", "contact"];

  return (
    <motion.nav
      className="fixed top-0 w-full bg-gray-900/60 backdrop-blur-lg z-50 border-b border-gray-700"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-blue-400 tracking-wide">
          Areeba<span className="text-pink-400">.Dev</span>
        </h1>

        <div className="hidden md:flex space-x-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            >
              {link.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
