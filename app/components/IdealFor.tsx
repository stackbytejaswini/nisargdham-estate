"use client";

import { motion } from "framer-motion";
import {
  Coffee,
  Hotel,
  Trees,
  PartyPopper,
  GraduationCap,
  Building2,
  HeartPulse,
  UtensilsCrossed,
} from "lucide-react";

const items = [
  {
    title: "Luxury Resort",
    icon: Hotel,
    emoji: "🏨",
    color: "from-green-500 to-emerald-700",
  },
  {
    title: "Restaurant",
    icon: UtensilsCrossed,
    emoji: "🍽️",
    color: "from-orange-400 to-red-500",
  },
  {
    title: "Café",
    icon: Coffee,
    emoji: "☕",
    color: "from-yellow-400 to-orange-500",
  },
  {
    title: "Farm Stay",
    icon: Trees,
    emoji: "🌿",
    color: "from-lime-500 to-green-600",
  },
  {
    title: "Wellness Centre",
    icon: HeartPulse,
    emoji: "🧘",
    color: "from-pink-500 to-rose-500",
  },
  {
    title: "Event Venue",
    icon: PartyPopper,
    emoji: "🎉",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Educational Campus",
    icon: GraduationCap,
    emoji: "🎓",
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Commercial Project",
    icon: Building2,
    emoji: "🏢",
    color: "from-cyan-500 to-blue-600",
  },
];

export default function IdealFor() {
  return (
    <section
      id="ideal"
      className="relative overflow-hidden py-24 bg-gradient-to-br from-green-50 via-white to-green-100"
    >
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-green-300 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-300 rounded-full blur-3xl opacity-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-green-700 font-semibold">
            Perfect For
          </p>

          <h2 className="text-5xl md:text-6xl font-bold text-green-900 mt-4">
            Ideal Business Opportunities
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
            Nisargdham Estate offers the perfect environment for hospitality,
            commercial ventures, wellness, education and unforgettable
            experiences surrounded by nature.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.05,
                }}
                className="bg-white rounded-3xl shadow-xl hover:shadow-green-300/50 transition-all p-8 border border-green-100"
              >
                <motion.div
                  whileHover={{
                    rotate: 360,
                    scale: 1.15,
                  }}
                  transition={{ duration: 0.6 }}
                  className={`w-20 h-20 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center mx-auto`}
                >
                  <Icon size={40} className="text-white" />
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                  }}
                  className="text-5xl text-center mt-6"
                >
                  {item.emoji}
                </motion.div>

                <h3 className="text-2xl font-bold text-center mt-5 text-green-900">
                  {item.title}
                </h3>

                <p className="text-center text-gray-600 mt-4 leading-7">
                  Perfect for establishing a successful{" "}
                  {item.title.toLowerCase()} in a peaceful and premium
                  environment.
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-green-700 to-emerald-500 text-white font-semibold"
                >
                  Explore →
                </motion.button>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}