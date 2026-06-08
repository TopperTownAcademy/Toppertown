"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowLeft, GraduationCap, Briefcase, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function SpokenEnglishCoursePage() {
  const commonServices = [
    "Interview Tips and Guidelines",
    "Speaking and Listening",
    "Skill Development",
    "English Communication Training"
  ];

  return (
    <div className="w-full bg-mint-50/30 min-h-screen pb-20">
      {/* Hero */}
      <section className="relative pt-32 pb-16 px-4 md:px-8">
        <div className="max-w-5xl mx-auto mb-8">
          <Link href="/courses" className="inline-flex items-center gap-2 text-emerald-dark font-medium hover:text-black transition-colors">
            <ArrowLeft size={20} /> Back to Courses
          </Link>
        </div>
        <div className="text-center relative z-10 max-w-4xl mx-auto">
          <div className="w-20 h-20 bg-mint-100 rounded-2xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm">🗣️</div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-black mb-6"
          >
            Spoken <span className="text-emerald-dark">English</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-black/70 font-semibold max-w-3xl mx-auto leading-relaxed"
          >
            Master the English language with immersive conversational practice tailored specifically for college students and working professionals.
          </motion.p>
        </div>
      </section>

      {/* Details Grid */}
      <section className="px-4 md:px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* For College Students */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[2rem] p-8 md:p-10 bg-white/60 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-mint-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="w-14 h-14 bg-emerald-dark text-white rounded-2xl flex items-center justify-center mb-6 shadow-md">
              <GraduationCap size={28} />
            </div>
            
            <h2 className="text-3xl font-bold text-black mb-6">For College Students</h2>
            
            <div className="space-y-4 mb-8">
              <h3 className="font-bold text-black/60 uppercase tracking-wider text-sm mb-2">Courses Included:</h3>
              {commonServices.map((service, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-emerald-dark shrink-0 mt-0.5" size={20} />
                  <span className="font-semibold text-black/80">{service}</span>
                </div>
              ))}
            </div>

            <div className="bg-mint-50 border border-mint-200 rounded-xl p-5 mt-auto">
              <div className="text-xs font-black uppercase text-emerald-dark tracking-widest mb-1">New Academic Year Offer</div>
              <p className="text-black font-bold flex items-center gap-2">
                Show your ID and Get <span className="text-xl text-[#ff6b6b]">250/- Off</span>
              </p>
            </div>
          </motion.div>

          {/* For Working Candidates */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-[2rem] p-8 md:p-10 bg-emerald-dark text-white relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-mint-400 rounded-full mix-blend-screen filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="w-14 h-14 bg-white text-emerald-dark rounded-2xl flex items-center justify-center mb-6 shadow-md">
              <Briefcase size={28} />
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-6">For Working Candidates</h2>
            
            <div className="space-y-4 mb-8">
              <h3 className="font-bold text-mint-100 uppercase tracking-wider text-sm mb-2">Services Included:</h3>
              {commonServices.map((service, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-mint-400 shrink-0 mt-0.5" size={20} />
                  <span className="font-semibold text-mint-50">{service}</span>
                </div>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 mt-auto">
              <div className="text-xs font-black uppercase text-mint-400 tracking-widest mb-1">New Academic Year Offer</div>
              <p className="text-white font-bold flex items-center gap-2">
                Join In and Get <span className="text-xl text-mint-200">200/- Off</span>
              </p>
            </div>
          </motion.div>

        </div>

        {/* Note */}
        <div className="glass-card rounded-2xl p-6 bg-[#fffbea] border border-[#fde68a] flex items-center justify-center gap-3 text-[#d97706]">
          <AlertCircle size={24} />
          <span className="font-bold text-lg">Note: Limited Slots available.</span>
        </div>
      </section>
    </div>
  );
}
