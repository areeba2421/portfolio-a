"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-center justify-center px-10 gap-10"
    >
      <motion.div
        className="md:w-1/2 text-center md:text-left"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text">
          Hi, I’m Areeba Khan ✨
        </h1>
        <p className="text-black-300 mt-6 text-lg">
          Frontend Developer crafting interactive, responsive, and visually captivating websites.
        </p>
        <a
          href="#contact"
          className="inline-block mt-8 px-6 py-3 bg-gradient-to-r from-pink-500 to-blue-500 text-white font-medium rounded-lg hover:shadow-[0_0_20px_#3b82f6] transition-all duration-300"
        >
          Let’s Connect
        </a>
      </motion.div>

      <motion.div
        className="md:w-1/2 flex justify-center"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Image
          src="/areeba.jpg"
          alt="Profile"
          width={200}
          height={320}
          className="rounded-full shadow-[0_0_30px_#3b82f6]"
        />
      </motion.div>
    </section>
  );
}
