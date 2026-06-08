"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, IndianRupee, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function HandwritingCoursePage() {
  const features = ["Flexible Hours", "Carefully Embraced", "Level Exams"];
  const levels = [
    { level: "LEVEL 1", price: "1200/- only" },
    { level: "LEVEL 2", price: "1500/- only" },
  ];

  return (
    <div className="w-full bg-mint-50/30 min-h-screen pb-20">
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto mb-8">
          <Link href="/courses" className="inline-flex items-center gap-2 text-emerald-dark font-medium hover:text-black transition-colors">
            <ArrowLeft size={20} /> Back to Courses
          </Link>
        </div>
        <div className="text-center relative z-10 max-w-4xl mx-auto">
          <div className="w-20 h-20 bg-mint-100 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm">✍️</div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-black mb-6"
          >
            Handwriting <span className="text-emerald-dark">Class</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-black/70 font-semibold max-w-3xl mx-auto leading-relaxed"
          >
            &quot;Hold your pencil right, make your future bright. Where neat letters start and practice becomes art! Step away from the screen and master the pen. Cool loops, straight lines, and confident minds.&quot;
          </motion.p>
        </div>
      </section>

      {/* Details Grid */}
      <section className="px-4 md:px-8 max-w-5xl mx-auto">
        <div className="glass-card rounded-3xl p-8 mb-12 bg-white/60">
          <h3 className="text-2xl font-bold text-black mb-6">Course Features</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-emerald-dark" size={24} />
                <span className="font-bold text-black/80">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Fee Structure */}
        <div className="glass-card rounded-3xl p-8 md:p-12 bg-white/60">
          <h2 className="text-3xl font-bold text-black mb-8 flex items-center gap-3">
            <IndianRupee className="text-emerald-dark" size={32} />
            Fee Structure
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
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
                <div className="text-3xl font-black text-black">{item.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
