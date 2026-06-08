"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users, Award, Smile, TrendingUp, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="w-full bg-mint-50/30">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 min-h-[60vh] flex flex-col justify-center overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-dark rounded-full mix-blend-multiply filter blur-[100px] opacity-10 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-mint-400 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 -translate-x-1/4 translate-y-1/3"></div>
        
        <div className="text-center relative z-10 p-8 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold text-black tracking-tight mb-6"
          >
            Our <span className="text-emerald-dark">Story</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-black/70 font-medium max-w-3xl mx-auto leading-relaxed"
          >
            We believe that education is not the filling of a pail, but the lighting of a fire. 
            Discover how a small online initiative grew into a beacon of holistic learning.
          </motion.p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto relative z-10">
        <div className="space-y-12">
          
          {/* 2019 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-16 border-l-8 border-emerald-dark"
          >
            <div className="md:w-1/3 text-center md:text-left">
              <h2 className="text-6xl font-black text-emerald-dark opacity-80 mb-2">2019</h2>
              <p className="text-xl font-bold text-black/80">Humble Beginnings</p>
            </div>
            <div className="md:w-2/3">
              <p className="text-lg text-black/70 leading-relaxed">
                Topper Town Academy started its journey online with just <strong>3 kids</strong>. Driven by a passion to impart quality education and personalized attention, we planted the seeds of our academy during a time when remote learning was just taking shape.
              </p>
            </div>
          </motion.div>

          {/* Growth */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row-reverse items-center gap-8 md:gap-16 border-r-8 border-mint-400"
          >
            <div className="md:w-1/3 text-center md:text-right">
              <div className="w-20 h-20 mx-auto md:ml-auto md:mr-0 bg-mint-100 rounded-full flex items-center justify-center mb-4">
                <TrendingUp size={40} className="text-emerald-dark" />
              </div>
              <p className="text-xl font-bold text-black/80">Rapid Growth</p>
            </div>
            <div className="md:w-2/3 text-center md:text-right">
              <p className="text-lg text-black/70 leading-relaxed">
                Our dedication quickly resonated with parents and learners alike. We expanded our reach, proudly working with over <strong>500 kids</strong> and more than <strong>200 adults</strong>. We cultivated countless happy moments, creating a growing community of highly satisfied customers.
              </p>
            </div>
          </motion.div>

          {/* 2023 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-16 border-l-8 border-emerald-dark"
          >
            <div className="md:w-1/3 text-center md:text-left">
              <h2 className="text-6xl font-black text-emerald-dark opacity-80 mb-2">2023</h2>
              <p className="text-xl font-bold text-black/80">Physical Roots</p>
            </div>
            <div className="md:w-2/3">
              <p className="text-lg text-black/70 leading-relaxed">
                We took a massive leap by starting our first Offline Class with just 4 kids. Transitioning from online to physical classrooms allowed us to build stronger, more personal connections.
              </p>
            </div>
          </motion.div>

          {/* Present */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[2rem] p-8 md:p-12 text-center bg-emerald-dark text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Heart size={120} />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4">Today & Beyond</h2>
              <p className="text-lg text-mint-100 leading-relaxed max-w-2xl mx-auto">
                We are incredibly proud to be making hundreds of little lives get better. Every day is a new opportunity to nurture potential, build confidence, and spread the joy of learning.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 md:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-8 text-center border border-white shadow-sm hover:-translate-y-2 transition-transform">
            <Users size={40} className="mx-auto text-emerald-dark mb-4" />
            <h3 className="text-4xl font-black text-black mb-1">500+</h3>
            <p className="text-black/60 font-medium">Kids Taught</p>
          </div>
          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-8 text-center border border-white shadow-sm hover:-translate-y-2 transition-transform">
            <Award size={40} className="mx-auto text-emerald-dark mb-4" />
            <h3 className="text-4xl font-black text-black mb-1">200+</h3>
            <p className="text-black/60 font-medium">Adults Trained</p>
          </div>
          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-8 text-center border border-white shadow-sm hover:-translate-y-2 transition-transform">
            <Smile size={40} className="mx-auto text-emerald-dark mb-4" />
            <h3 className="text-4xl font-black text-black mb-1">100%</h3>
            <p className="text-black/60 font-medium">Happy Customers</p>
          </div>
          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-8 text-center border border-white shadow-sm hover:-translate-y-2 transition-transform">
            <Sparkles size={40} className="mx-auto text-emerald-dark mb-4" />
            <h3 className="text-4xl font-black text-black mb-1">∞</h3>
            <p className="text-black/60 font-medium">Happy Moments</p>
          </div>
        </div>
      </section>
    </div>
  );
}
