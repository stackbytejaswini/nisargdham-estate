"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">
            🌿 Nisargdham
          </h1>
          <p className="text-xs tracking-[3px] text-green-200">
            SANJEEVANI CENTER
          </p>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          <li>
            <a href="#home" className="hover:text-green-300 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-green-300 transition">
              About
            </a>
          </li>

          <li>
            <a href="#ideal" className="hover:text-green-300 transition">
              Ideal For
            </a>
          </li>

          <li>
            <a href="#gallery" className="hover:text-green-300 transition">
              Gallery
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-green-300 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Contact Button */}
        <a
          href="https://wa.me/918087999500"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full transition"
        >
          Contact Owner
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-900 text-white">

          <a
            href="#home"
            className="block px-6 py-4 hover:bg-green-800"
          >
            Home
          </a>

          <a
            href="#about"
            className="block px-6 py-4 hover:bg-green-800"
          >
            About
          </a>

          <a
            href="#ideal"
            className="block px-6 py-4 hover:bg-green-800"
          >
            Ideal For
          </a>

          <a
            href="#gallery"
            className="block px-6 py-4 hover:bg-green-800"
          >
            Gallery
          </a>

          <a
            href="#contact"
            className="block px-6 py-4 hover:bg-green-800"
          >
            Contact
          </a>

        </div>
      )}
    </nav>
  );
}