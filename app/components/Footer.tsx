"use client";

import { ChevronUp, Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/918087999500"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl z-50 transition hover:scale-110"
      >
        <MessageCircle size={30} />
      </a>

      {/* Scroll To Top */}
      <button
        onClick={scrollTop}
        className="fixed bottom-24 right-6 bg-yellow-400 hover:bg-yellow-300 text-black p-4 rounded-full shadow-xl z-50 transition hover:scale-110"
      >
        <ChevronUp size={28} />
      </button>

      <footer className="bg-[#0b2d16] text-white pt-20 pb-10">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">

          {/* Logo */}
          <div>
            <h2 className="text-4xl font-bold text-green-300">
              🌿 Nisargdham
            </h2>

            <p className="mt-6 text-green-100 leading-8">
              Premium Commercial Property available for Long-Term Lease.
              A perfect destination for resorts, cafés, restaurants,
              wellness centres, educational institutes and commercial
              projects.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">
              Quick Links
            </h3>

            <div className="space-y-4">

              <a href="#home" className="block hover:text-yellow-300">
                Home
              </a>

              <a href="#about" className="block hover:text-yellow-300">
                About
              </a>

              <a href="#ideal" className="block hover:text-yellow-300">
                Ideal For
              </a>

              <a href="#gallery" className="block hover:text-yellow-300">
                Gallery
              </a>

              <a href="#contact" className="block hover:text-yellow-300">
                Contact
              </a>

            </div>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-2xl font-semibold mb-6">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <Phone />
                <span>+91 8087999500</span>
              </div>

              <div className="flex items-center gap-4">
                <Mail />
                <span>
                  nectorthecancerinstitute@gmail.com
                </span>
              </div>

              <div className="flex items-start gap-4">
                <MapPin />
                <span>
                  H5JX+37,
                  Satana,
                  Maharashtra 423301
                </span>
              </div>

            </div>

          </div>

        </div>

        <hr className="my-10 border-green-700" />

        <div className="text-center text-green-200">

          © 2026 Nisargdham Estate.
          <br />

          Designed with ❤️ by Tejaswini Dhondge

        </div>

      </footer>
    </>
  );
}

