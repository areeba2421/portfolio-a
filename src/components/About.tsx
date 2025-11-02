"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 px-10 bg-purple-200">
      <motion.h2
        className="text-center text-4xl font-bold mb-12 text-black-400"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        About Me
      </motion.h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <Image
            src="/about.jpg"
            alt="About"
            width={400}
            height={400}
            className="rounded-2xl shadow-[0_0_40px_#3b82f6]"
          />
        </motion.div>

        <motion.p
          className="text-lg text-pink-600 leading-relaxed"
          initial={{ x: 60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          I’m a passionate Frontend Developer with expertise in React, Next.js, and TypeScript.
          I love turning complex problems into elegant, user-friendly designs and creating smooth animations that bring ideas to life.
        </motion.p>
      </div>
    </section>
  );
}
