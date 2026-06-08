"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Classroom', 'Activities', 'Events'];

  // Added varying heights (hClass) to demonstrate the Masonry effect
  const images = [
    { src: "/img/i1.webp", category: "Classroom", alt: "Kids learning", hClass: "h-[300px]" },
    { src: "/img/i2.webp", category: "Classroom", alt: "Students studying", hClass: "h-[450px]" },
    { src: "/img/i3.webp", category: "Activities", alt: "Playful learning", hClass: "h-[250px]" },
    { src: "/img/i4.webp", category: "Events", alt: "Teacher in class", hClass: "h-[400px]" },
    { src: "/img/i1.webp", category: "Activities", alt: "Kids drawing", hClass: "h-[350px]" },
    { src: "/img/i2.webp", category: "Events", alt: "Annual day", hClass: "h-[280px]" },
    { src: "/img/i3.webp", category: "Classroom", alt: "Reading time", hClass: "h-[420px]" },
    { src: "/img/i4.webp", category: "Activities", alt: "Playground", hClass: "h-[320px]" },
  ];

  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <section className="pt-32 pb-24 px-4 md:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-extrabold mb-6 text-black"
        >
          Our <span className="text-emerald-dark">Gallery</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl text-black/70 font-medium max-w-2xl mx-auto mb-10"
        >
          Take a peek into the joyful learning environment at Topper Town. 
          See our students in action!
        </motion.p>

        {/* Filter Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
                filter === cat 
                  ? 'glass-button-primary scale-105' 
                  : 'glass-button-ghost bg-white/50 text-emerald-dark border border-emerald-dark/20 hover:bg-white hover:-translate-y-1'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Masonry Image Grid */}
      <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        <AnimatePresence>
          {filteredImages.map((img, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={`${img.src}-${i}`}
              className={`relative group rounded-3xl overflow-hidden bg-mint-50/50 shadow-sm border border-emerald-dark/10 cursor-pointer break-inside-avoid ${img.hClass}`}
            >
              <Image 
                src={img.src} 
                alt={img.alt} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <span className="text-white font-bold text-xl tracking-wide translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {img.category}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
