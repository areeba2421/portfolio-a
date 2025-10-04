"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Projects() {
  const projects = [
    { title: "Personal Portfolio", img: "/gg.jpg", desc: "Responsive Next.js portfolio with dark theme and animation." },
    { title: "E-Commerce UI", img: "/img.jpg", desc: "Modern shopping interface with TypeScript & Tailwind." },
  ];

  return (
    <section id="projects" className="py-20 text-center bg-brown-950">
      <motion.h2
        className="text-4xl font-bold mb-10 text-blue-400"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        My Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto px-6">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            className="bg-gray-900 rounded-xl overflow-hidden shadow-[0_0_20px_#1e40af] hover:scale-105 transition-transform"
            whileHover={{ scale: 1.05 }}
          >
            <Image src={p.img} alt={p.title} width={600} height={400} />
            <div className="p-6 text-left">
              <h3 className="text-2xl font-semibold text-pink-400">{p.title}</h3>
              <p className="text-gray-300 mt-2">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
