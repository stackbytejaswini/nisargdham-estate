"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero.png')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-green-950/55"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-6">

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="uppercase tracking-[6px] text-yellow-400 text-sm font-semibold mb-5"
        >
          Prime Long-Term Rental Opportunity
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-light text-white leading-tight"
        >
          Premium Property Available
          <br />
          for Rent
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 max-w-4xl text-lg md:text-xl text-gray-200 leading-8"
        >
          A spacious and beautiful property available for long-term lease.
          Ideal for cafés, restaurants, resorts, farm stays, event venues,
          commercial projects or any business that requires a peaceful and
          attractive location.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-col sm:flex-row gap-6"
        >
          <a
            href="#gallery"
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-10 py-4 rounded-md transition"
          >
            VIEW GALLERY
          </a>

          <a
            href="https://wa.me/918087999500"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white text-white hover:bg-white hover:text-black px-10 py-4 rounded-md transition"
          >
            CONTACT OWNER
          </a>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 text-white text-4xl"
        >
          ↓
        </motion.div>

      </div>
    </section>
  );
}