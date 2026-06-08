"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, IndianRupee, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function DrawingCoursePage() {
  const levels = [
    { level: "LEVEL 1", price: "1300/- only" },
    { level: "LEVEL 2", price: "1300/- only" },
    { level: "LEVEL 3", price: "1500/- only" },
    { level: "LEVEL 4", price: "1500/- only" },
    { level: "LEVEL 5", price: "2000/- only" },
  ];

  return (
    <div className="w-full bg-mint-50/30 min-h-screen pb-20">
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4 md:px-8">
        <Link href="/courses" className="inline-flex items-center gap-2 text-emerald-dark font-medium hover:text-black transition-colors mb-8 max-w-4xl mx-auto block">
          <ArrowLeft size={20} /> Back to Courses
        </Link>
        <div className="text-center relative z-10 max-w-4xl mx-auto">
          <div className="w-20 h-20 bg-mint-100 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm">🎨</div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-black mb-6"
          >
            Drawing <span className="text-emerald-dark">Class</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-black/70 font-semibold max-w-3xl mx-auto leading-relaxed"
          >
            &quot;Every big artist started with a small doodle. Come learn how to turn your wildest ideas into colorful reality! Lines, shapes, and a splash of fun, discover the joy of drawing, one brushstroke at a time!&quot;
          </motion.p>
        </div>
      </section>

      {/* Details Grid */}
      <section className="px-4 md:px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="glass-card rounded-3xl p-8 flex items-start gap-4 bg-white/60">
            <div className="w-12 h-12 bg-mint-100 rounded-full flex items-center justify-center shrink-0 text-emerald-dark">
              <Calendar size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-black mb-2">Schedule</h3>
              <p className="text-black/70 font-medium">Tuesday & Thursday</p>
              <p className="text-emerald-dark font-bold mt-1">6:30 PM to 7:30 PM</p>
            </div>
          </div>
        </div>

        {/* Fee Structure */}
        <div className="glass-card rounded-3xl p-8 md:p-12 bg-white/60">
          <h2 className="text-3xl font-bold text-black mb-8 flex items-center gap-3">
            <IndianRupee className="text-emerald-dark" size={32} />
            Fee Structure (Exam Levels)
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {levels.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-mint-50/50 border border-emerald-dark/10 rounded-2xl p-6 hover:bg-mint-100/50 transition-colors"
              >
                <div className="text-emerald-dark font-bold text-sm tracking-widest mb-1">{item.level}</div>
                <div className="text-2xl font-black text-black">{item.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
