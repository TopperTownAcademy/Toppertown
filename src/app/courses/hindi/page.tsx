"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Mail, IndianRupee, ArrowLeft, Users } from 'lucide-react';
import Link from 'next/link';

export default function HindiCoursePage() {
  const levels = [
    { level: "PARICHAYA", price: "800/-" },
    { level: "PRATHAMIC", price: "850/-" },
    { level: "MADHYAMA", price: "850/-" },
    { level: "RASHTRABHASHA", price: "1000/-" },
    { level: "PRAVESHIKA", price: "1000/-" },
    { level: "VISHARAD POORVARDH", price: "1000/-" },
    { level: "VISHARAD UTTARARDH", price: "1000/-" },
    { level: "PRAVEEN POORVARDH", price: "1200/-" },
    { level: "PRAVEEN UTTARARDH", price: "1200/-" },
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
          <div className="w-20 h-20 bg-mint-100 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm">अ</div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-black mb-6"
          >
            Hindi Level Exam <span className="text-emerald-dark">Coaching</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-black/70 font-semibold max-w-3xl mx-auto leading-relaxed"
          >
            Master the national language through our structured curriculum designed to prepare you for all major graded exams.
          </motion.p>
        </div>
      </section>

      {/* Details Grid */}
      <section className="px-4 md:px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="glass-card rounded-3xl p-6 flex flex-col items-center text-center bg-white/60">
            <div className="w-12 h-12 bg-mint-100 rounded-full flex items-center justify-center mb-4 text-emerald-dark">
              <Users size={24} />
            </div>
            <h3 className="font-bold text-black mb-1">Open For</h3>
            <p className="text-black/70">All Graders</p>
          </div>
          
          <div className="glass-card rounded-3xl p-6 flex flex-col items-center text-center bg-white/60">
            <div className="w-12 h-12 bg-mint-100 rounded-full flex items-center justify-center mb-4 text-emerald-dark">
              <Calendar size={24} />
            </div>
            <h3 className="font-bold text-black mb-1">Frequency</h3>
            <p className="text-black/70">Weekly 3 Days</p>
          </div>

          <div className="glass-card rounded-3xl p-6 flex flex-col items-center text-center bg-white/60">
            <div className="w-12 h-12 bg-mint-100 rounded-full flex items-center justify-center mb-4 text-emerald-dark">
              <Clock size={24} />
            </div>
            <h3 className="font-bold text-black mb-1">Duration</h3>
            <p className="text-black/70">1 Hr Class</p>
          </div>
        </div>

        {/* Fee Structure */}
        <div className="glass-card rounded-3xl p-8 md:p-12 bg-white/60 mb-12">
          <h2 className="text-3xl font-bold text-black mb-8 flex items-center gap-3">
            <IndianRupee className="text-emerald-dark" size={32} />
            Fee Structure (Levels)
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {levels.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-mint-50/50 border border-emerald-dark/10 rounded-2xl p-6 hover:bg-mint-100/50 transition-colors"
              >
                <div className="text-emerald-dark font-bold text-sm tracking-widest mb-1">{item.level}</div>
                <div className="text-2xl font-black text-black">{item.price}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact info specific to Hindi */}
        <div className="glass-card rounded-3xl p-8 bg-emerald-dark text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Mail size={120} />
          </div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-4">Have Questions?</h3>
            <p className="text-mint-100 mb-6">Reach out to us directly for inquiries about the Hindi Level Exams.</p>
            <a href="mailto:toppertown2000@gmail.com" className="inline-flex items-center gap-2 bg-white text-emerald-dark px-8 py-4 rounded-full font-bold hover:bg-mint-50 transition-colors">
              <Mail size={20} />
              toppertown2000@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
