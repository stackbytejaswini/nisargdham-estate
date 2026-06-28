"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Trees, Car, Building2, MapPinned } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-white to-green-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side Image */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Image
              src="/images/hero.png"
              alt="Nisargdham Estate"
              width={700}
              height={500}
              className="rounded-3xl shadow-2xl object-cover"
            />

            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-3xl font-bold text-green-700">100%</h3>
              <p className="text-gray-600">
                Peaceful Environment
              </p>
            </div>
          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[5px] text-green-700 font-semibold">
              About Property
            </p>

            <h2 className="text-5xl font-bold text-green-900 mt-4">
              Experience Nature &
              <br />
              Premium Infrastructure
            </h2>

            <p className="mt-8 text-lg text-gray-600 leading-8">
              Nisargdham Estate offers an ideal combination of lush greenery,
              modern infrastructure, spacious roads and peaceful surroundings.
              It is a perfect destination for commercial developments,
              hospitality projects and wellness businesses.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-green-300 transition">
                <Trees className="text-green-700 mb-3" size={35} />
                <h3 className="font-bold text-lg">Green Surroundings</h3>
                <p className="text-gray-600 mt-2">
                  Beautiful gardens and coconut trees.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-green-300 transition">
                <Car className="text-green-700 mb-3" size={35} />
                <h3 className="font-bold text-lg">Spacious Parking</h3>
                <p className="text-gray-600 mt-2">
                  Wide internal roads & parking.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-green-300 transition">
                <Building2 className="text-green-700 mb-3" size={35} />
                <h3 className="font-bold text-lg">Commercial Ready</h3>
                <p className="text-gray-600 mt-2">
                  Perfect for business opportunities.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-green-300 transition">
                <MapPinned className="text-green-700 mb-3" size={35} />
                <h3 className="font-bold text-lg">Prime Location</h3>
                <p className="text-gray-600 mt-2">
                  Easy accessibility with scenic views.
                </p>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}