"use client";
import { motion } from "framer-motion";

export default function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind", "Framer Motion"];

  return (
    <section id="skills" className="py-20 text-center bg-gradient-to-b from-purple-700 to-gray-400">
      <motion.h2
        className="text-4xl font-bold mb-10 text-pink-400"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        My Skills
      </motion.h2>

      <div className="flex flex-wrap justify-center gap-5 max-w-3xl mx-auto">
        {skills.map((skill, i) => (
          <motion.span
            key={i}
            className="px-6 py-3 bg-gray-800 rounded-full text-blue-300 border border-blue-500 shadow-[0_0_10px_#3b82f6] hover:shadow-[0_0_20px_#ec4899] transition"
            whileHover={{ scale: 1.1 }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
