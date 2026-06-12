"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const Facebook = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);
const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
);
const Youtube = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
);

export default function Footer() {
  return (
    <footer className="relative bg-emerald-dark pt-16 pb-8 mt-24">
      {/* Wavy Animation Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] transform -translate-y-[99%]">
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-[200%] h-[60px] md:h-[100px] text-emerald-dark">
          <motion.path 
            className="fill-current" 
            d="M0,50 C150,100 350,0 500,50 C650,100 850,0 1000,50 L1000,100 L0,100 Z"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left mb-12 relative z-10">
        <div className="flex flex-col items-center md:items-start gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/Toppertown_logo.png" alt="Topper Town Logo" width={56} height={56} className="object-contain rounded-full" />
            <span className="text-2xl md:text-3xl font-black text-white tracking-tight">Topper Town Academy</span>
          </Link>
          <p className="text-mint-100 font-medium max-w-xs leading-relaxed">
            Fall in love with learning. Chennai&apos;s premier academy for all age groups.
          </p>
        </div>
        
        <div className="flex flex-col items-center md:items-start gap-4">
          <h4 className="text-xl font-bold text-mint-200">Quick Links</h4>
          <nav className="flex flex-col gap-3 font-semibold text-white/80">
            <Link href="/courses" className="hover:text-mint-300 transition-colors">Courses</Link>
            <Link href="/about" className="hover:text-mint-300 transition-colors">Why Choose Us</Link>
            <Link href="/gallery" className="hover:text-mint-300 transition-colors">Gallery</Link>
            <Link href="/#contact" className="hover:text-mint-300 transition-colors">Contact Us</Link>
          </nav>
        </div>

        <div className="flex flex-col items-center md:items-start gap-4">
          <h4 className="text-xl font-bold text-mint-200">Follow Us</h4>
          <div className="flex gap-4">
            <motion.a whileHover={{ y: -5, scale: 1.1 }} href="https://www.facebook.com/Toppertownacademy/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 border border-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <Facebook className="w-6 h-6" />
            </motion.a>
            <motion.a whileHover={{ y: -5, scale: 1.1 }} href="https://www.instagram.com/toppertownacademy2023/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 border border-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <Instagram className="w-6 h-6" />
            </motion.a>
            <motion.a whileHover={{ y: -5, scale: 1.1 }} href="https://www.youtube.com/@toppertownacademy" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/10 border border-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <Youtube className="w-6 h-6" />
            </motion.a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 max-w-7xl mx-auto px-4 md:px-8 text-center text-mint-100/60 font-medium text-sm relative z-10">
        <p className="mb-2">© 2026 Topper Town Academy. All rights reserved.</p>
        <a 
          href="https://maps.app.goo.gl/buy8sg1HZNSVKW9R9" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hover:text-white transition-colors"
        >
          #16, Market Street, Ayanavaram, Chennai
        </a>
      </div>
    </footer>
  );
}
