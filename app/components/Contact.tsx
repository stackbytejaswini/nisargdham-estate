"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-br from-green-900 via-green-800 to-green-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-yellow-300">
            Contact
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Let's Talk
          </h2>

          <p className="mt-6 text-lg text-green-100 max-w-3xl mx-auto">
            Interested in leasing Nisargdham Estate? Contact us today to
            schedule a site visit or discuss your requirements.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 flex gap-5">
              <Phone className="text-yellow-300" size={35} />
              <div>
                <h3 className="text-2xl font-semibold">Phone</h3>
                <p className="text-green-100 mt-2">
                  +91 8087999500
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 flex gap-5">
              <Mail className="text-yellow-300" size={35} />
              <div>
                <h3 className="text-2xl font-semibold">Email</h3>
                <p className="text-green-100 mt-2">
                  nectorthecancerinstitute@gmail.com
                </p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 flex gap-5">
              <MapPin className="text-yellow-300" size={35} />
              <div>
                <h3 className="text-2xl font-semibold">Location</h3>
                <p className="text-green-100 mt-2">
                  H5JX+37, Satana,
                  Maharashtra 423301
                </p>
              </div>
            </div>

            <div className="flex gap-4 mt-8">

              <a
                href="tel:8087999500"
                className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
              >
                📞 Call Now
              </a>

              <a
                href="https://wa.me/918087999500"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 px-8 py-4 rounded-full font-bold hover:scale-105 transition flex items-center gap-2"
              >
                <MessageCircle size={22} />
                WhatsApp
              </a>

            </div>

          </motion.div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >

            <iframe
              src="https://www.google.com/maps?q=H5JX+37,Satana,Maharashtra&output=embed"
              width="100%"
              height="500"
              loading="lazy"
              className="rounded-3xl shadow-2xl"
            ></iframe>

          </motion.div>

        </div>

      </div>
    </section>
  );
}