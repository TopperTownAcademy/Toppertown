"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Classroom', 'Activities', 'Events'];

  // Added varying heights (hClass) to demonstrate the Masonry effect
  const images = [
    { src: "/img/i1.webp", category: "Classroom", alt: "Kids learning in classroom", hClass: "h-[300px]" },
    { src: "/img/i2.webp", category: "Classroom", alt: "Students studying", hClass: "h-[450px]" },
    { src: "/img/i3.webp", category: "Activities", alt: "Playful learning session", hClass: "h-[250px]" },
    { src: "/img/i4.webp", category: "Events", alt: "Teacher interactive class", hClass: "h-[400px]" },
    { src: "/img/i5.webp", category: "Activities", alt: "Kids drawing together", hClass: "h-[350px]" },
    { src: "/img/i6.webp", category: "Events", alt: "Annual day and festivals", hClass: "h-[280px]" },
    { src: "/img/i7.webp", category: "Classroom", alt: "Reading time activity", hClass: "h-[420px]" },
    { src: "/img/i8.webp", category: "Activities", alt: "Playground activity", hClass: "h-[320px]" },
    { src: "/img/i9.webp", category: "Classroom", alt: "Active learning session", hClass: "h-[380px]" },
    { src: "/img/i10.webp", category: "Events", alt: "School event celebration", hClass: "h-[300px]" },
    { src: "/img/i11.webp", category: "Activities", alt: "Creative hands-on work", hClass: "h-[440px]" },
    { src: "/img/i12.webp", category: "Classroom", alt: "Group study learning", hClass: "h-[260px]" },
    { src: "/img/i13.webp", category: "Events", alt: "Parents meeting session", hClass: "h-[410px]" },
    { src: "/img/i14.webp", category: "Activities", alt: "Painting and crafts", hClass: "h-[340px]" },
    { src: "/img/i15.webp", category: "Classroom", alt: "Academic focus time", hClass: "h-[430px]" },
    { src: "/img/i16.webp", category: "Events", alt: "Festival celebration gathering", hClass: "h-[290px]" },
    { src: "/img/i17.webp", category: "Activities", alt: "Outdoor sports activity", hClass: "h-[330px]" },
    { src: "/img/i18.webp", category: "Classroom", alt: "Storytelling and phonics", hClass: "h-[400px]" },
    { src: "/img/i19.webp", category: "Events", alt: "Special school awards", hClass: "h-[310px]" },
    { src: "/img/i20.webp", category: "Activities", alt: "Group games and bonding", hClass: "h-[450px]" },
    { src: "/img/i21.webp", category: "Classroom", alt: "Student learning and tasks", hClass: "h-[270px]" },
    { src: "/img/i22.webp", category: "Events", alt: "Science and craft exhibition", hClass: "h-[420px]" },
    { src: "/img/i23.webp", category: "Activities", alt: "Music and expressions class", hClass: "h-[360px]" },
    { src: "/img/i24.webp", category: "Classroom", alt: "Handwriting development", hClass: "h-[390px]" },
    { src: "/img/i25.webp", category: "Events", alt: "Certificate distribution", hClass: "h-[320px]" },
    { src: "/img/i26.webp", category: "Activities", alt: "Craft and motor skills", hClass: "h-[410px]" },
    { src: "/img/i27.webp", category: "Classroom", alt: "Maths and numbers session", hClass: "h-[280px]" },
    { src: "/img/i28.webp", category: "Events", alt: "Cultural dance show", hClass: "h-[430px]" },
    { src: "/img/i29.webp", category: "Activities", alt: "General school activity", hClass: "h-[350px]" },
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
