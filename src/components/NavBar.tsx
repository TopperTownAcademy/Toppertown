"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useIsChristmasEventActive } from "@/utils/christmasEvent";

export default function Navbar() {
  const isEventActive = useIsChristmasEventActive();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-4 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-300`}
    >
      <nav
        className={`w-full max-w-5xl rounded-full px-6 py-3 flex items-center justify-between glass-panel transition-all duration-300 ${
          isScrolled ? "py-2 shadow-xl" : "py-4"
        }`}
      >
        <Link href="/" className="flex items-center gap-2">
          <Image src="/Toppertown_logo.png" alt="Topper Town Academy Logo" width={32} height={32} className="w-8 h-8 object-contain rounded-full bg-white shadow-sm" />
          <span className="font-bold text-lg text-emerald-dark hidden sm:block tracking-tight">
            Topper Town Academy
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-7 text-black/80 font-medium text-sm">
          <Link href="/" className="hover:text-emerald-dark transition-colors">Home</Link>
          {isEventActive && (
            <Link href="/events" className="hover:text-red-700 transition-colors flex items-center gap-1.5 font-bold text-red-600 group">
              <span>Events</span>
              <span className="text-[10px] bg-gradient-to-r from-red-600 to-rose-600 text-white px-2 py-0.5 rounded-full font-black animate-pulse shadow-sm group-hover:scale-105 transition-transform">
                Christmas 🎄
              </span>
            </Link>
          )}
          <Link href="/courses" className="hover:text-emerald-dark transition-colors">Courses</Link>
          <Link href="/gallery" className="hover:text-emerald-dark transition-colors">Gallery</Link>
          <Link href="/why-us" className="hover:text-emerald-dark transition-colors">Why Us</Link>
          <Link href="/contact" className="hover:text-emerald-dark transition-colors">Contact</Link>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Link 
            href="https://wa.me/917604974269" 
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button-primary px-6 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2"
          >
            Chat on WhatsApp
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-emerald-dark p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-4 right-4 bg-white shadow-xl border border-emerald-dark/10 rounded-2xl p-6 flex flex-col gap-4 md:hidden"
        >
          <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-medium text-black">Home</Link>
          {isEventActive && (
            <Link href="/events" onClick={() => setIsOpen(false)} className="text-lg font-bold text-red-600 flex items-center justify-between">
              <span>Christmas Events 2026</span>
              <span className="text-xs bg-red-600 text-white px-2.5 py-0.5 rounded-full font-bold">New 🎄</span>
            </Link>
          )}
          <Link href="/courses" onClick={() => setIsOpen(false)} className="text-lg font-medium text-black">Courses</Link>
          <Link href="/gallery" onClick={() => setIsOpen(false)} className="text-lg font-medium text-black">Gallery</Link>
          <Link href="/why-us" onClick={() => setIsOpen(false)} className="text-lg font-medium text-black">Why Us</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="text-lg font-medium text-black">Contact</Link>
          <Link 
            href="https://wa.me/917604974269" 
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button-primary px-6 py-3 rounded-full text-center font-semibold mt-4"
            onClick={() => setIsOpen(false)}
          >
            Chat on WhatsApp
          </Link>
        </motion.div>
      )}
    </motion.header>
  );
}
