"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

const images = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg",
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-24 bg-gradient-to-b from-green-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-green-700 font-semibold">
            Gallery
          </p>

          <h2 className="text-5xl font-bold text-green-900 mt-4">
            Explore Nisargdham Estate
          </h2>

          <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
            Experience the beauty of lush greenery, peaceful surroundings,
            spacious roads, gardens and premium commercial infrastructure.
          </p>
        </motion.div>

        {/* Gallery */}
        <PhotoProvider>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {images.map((img, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="overflow-hidden rounded-3xl shadow-2xl bg-white"
              >

                <PhotoView src={img}>
                  <div className="cursor-pointer overflow-hidden">

                    <Image
                      src={img}
                      alt={`Gallery ${index + 1}`}
                      width={700}
                      height={500}
                      className="w-full h-80 object-cover transition duration-700 hover:scale-110"
                    />

                  </div>
                </PhotoView>

                <div className="p-5">

                  <h3 className="text-2xl font-semibold text-green-900">
                    🌿 Scenic View {index + 1}
                  </h3>

                  <p className="text-gray-600 mt-3">
                    Beautiful landscape, greenery and premium commercial
                    surroundings at Nisargdham Estate.
                  </p>

                </div>

              </motion.div>

            ))}

          </div>
        </PhotoProvider>

      </div>
    </section>
  );
}