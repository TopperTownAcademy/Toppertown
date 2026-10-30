"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, DollarSign, MessageCircle, Type } from "lucide-react";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { useIsChristmasEventActive } from "@/utils/christmasEvent";

export default function Hero() {
  const isEventActive = useIsChristmasEventActive();
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-12 overflow-hidden">
      {/* Background Animated Spheres */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 -left-20 w-96 h-96 bg-mint-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50"
        />
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, -20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-40 -right-20 w-96 h-96 bg-emerald-dark rounded-full mix-blend-multiply filter blur-3xl opacity-10"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-16">
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-100/80 text-emerald-dark font-extrabold text-sm border border-emerald-dark/10 shadow-sm mb-6 hover:scale-105 transition-transform"
              >
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-dark animate-pulse"></span>
                Freelancing for Schools & Colleges: Spoken English & Phonics Class
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl md:text-7xl font-extrabold tracking-tight text-black mb-6"
              >
                Fall in Love with <br />
                <span className="text-emerald-dark inline-block relative">
                  Learning
                  <motion.span
                    className="absolute bottom-1 left-0 w-full h-3 bg-mint-400/50 -z-10"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg md:text-xl text-black/70 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                Chennai&apos;s premier academy offering comprehensive courses for toddlers to adults. Elevate your skills in a premium, engaging environment.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                {isEventActive && (
                  <a 
                    href="#christmas-event" 
                    className="w-full sm:w-auto px-7 py-4 rounded-full text-base font-extrabold flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white shadow-lg shadow-red-500/30 hover:scale-105 active:scale-95 transition-all"
                  >
                    <span>🎄 Christmas Events 2026</span>
                    <span className="text-xs bg-amber-300 text-red-950 font-black px-2.5 py-0.5 rounded-full">New!</span>
                  </a>
                )}
                <Link href="/contact" className="w-full sm:w-auto glass-button-primary px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2">
                  Enroll Today
                  <ArrowRight size={20} />
                </Link>
                <Link href="/courses" className="w-full sm:w-auto glass-button-ghost px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2">
                  View Courses
                </Link>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex-1 w-full max-w-lg lg:max-w-none hidden sm:block relative"
            >
              <DotLottieReact
                src="/education.json"
                loop
                autoplay
                className="w-full h-auto drop-shadow-2xl relative z-10"
              />

              {/* Floating Course Badges */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-6 lg:-left-10 z-20 glass-panel px-6 py-3 rounded-2xl flex items-center gap-3 shadow-xl border border-white/50 backdrop-blur-xl bg-white/60"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-dark flex items-center justify-center text-white font-bold text-lg shadow-md">
                  <Type size={20} />
                </div>
                <span className="font-bold text-black text-lg">Phonics</span>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-16 -right-6 lg:-right-4 z-20 glass-panel px-6 py-3 rounded-2xl flex items-center gap-3 shadow-xl border border-white/50 backdrop-blur-xl bg-white/60"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-dark flex items-center justify-center text-white font-bold text-lg shadow-md">
                  <MessageCircle size={20} />
                </div>
                <span className="font-bold text-black text-lg whitespace-nowrap">Spoken English</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Floating Stats Orbs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {[
              {
                icon: <BookOpen size={24} />,
                title: "10+",
                desc: "Courses",
                delay: 0,
                anim: [-5, 5, -5]
              },
              {
                icon: <Users size={24} />,
                title: "4+",
                desc: "Age Groups",
                delay: 0.5,
                anim: [5, -5, 5]
              },
              {
                icon: <DollarSign size={24} />,
                title: "₹49/hr",
                desc: "Starting From",
                delay: 1,
                anim: [-4, 6, -4]
              }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                animate={{ y: stat.anim }}
                transition={{ duration: 4 + (idx * 0.5), repeat: Infinity, ease: "easeInOut", delay: stat.delay }}
                className="glass-card p-6 rounded-3xl flex flex-col items-center justify-center gap-3 relative group overflow-hidden duration-500"
              >
                {/* Hover Background Blobs */}
                <div className="absolute blur-2xl duration-500 group-hover:blur-none w-48 h-48 rounded-full group-hover:translate-x-8 group-hover:translate-y-8 bg-mint-300/60 -right-10 -bottom-10 z-0"></div>
                <div className="absolute blur-xl duration-500 group-hover:blur-none w-16 h-16 rounded-full group-hover:translate-x-4 group-hover:translate-y-2 bg-emerald-dark/30 right-12 bottom-12 z-0"></div>
                <div className="absolute blur-2xl duration-500 group-hover:blur-none w-32 h-32 rounded-full group-hover:translate-x-6 group-hover:-translate-y-6 bg-mint-400/50 -right-4 -top-6 z-0"></div>
                <div className="absolute blur-xl duration-500 group-hover:blur-none w-20 h-20 bg-emerald-dark/10 rounded-full group-hover:-translate-x-4 left-4 top-4 z-0"></div>

                {/* Content */}
                <div className="z-10 flex flex-col items-center justify-center gap-3 w-full h-full relative">
                  <div className="w-12 h-12 rounded-full bg-mint-100 flex items-center justify-center text-emerald-dark relative z-10 group-hover:scale-110 transition-transform duration-500">
                    {stat.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-black relative z-10">{stat.title}</h3>
                  <p className="text-black/60 font-medium relative z-10">{stat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
