"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-20 text-center bg-gradient-to-t from-gray-red-950 to-gray-900">
      <motion.h2
        className="text-4xl font-bold mb-10 text-pink-400"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Contact Me
      </motion.h2>

      <form className="max-w-md mx-auto bg-gray-900 p-6 rounded-xl shadow-[0_0_20px_#3b82f6] space-y-4">
        <input type="text" placeholder="Your Name" className="w-full px-4 py-2 bg-gray-400 rounded-lg" />
        <input type="email" placeholder="Your Email" className="w-full px-4 py-2 bg-gray-400 rounded-lg" />
        <textarea placeholder="Your Message" rows={4} className="w-full px-4 py-2 bg-gray-400 rounded-lg" />
        <button type="submit" className="w-full bg-gradient-to-r from-pink-500 to-blue-500 py-2 rounded-lg font-semibold">
          Send Message
        </button>
      </form>

      <div className="flex justify-center gap-6 mt-8 text-blue-400">
        <a href="mailto:areebayaqoob2421@gmail.com" className="hover:text-pink-400">📧 Email</a>
        <a href="https://wa.me/+923491518621" className="hover:text-green-400">💬 WhatsApp</a>
        <a href="https://github.com/areeba2421" className="hover:text-gray-300">💻 GitHub</a>
      </div>
    </section>
  );
}
