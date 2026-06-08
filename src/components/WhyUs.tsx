"use client";

import { motion } from "framer-motion";
import { Quote, Sparkles, BrainCircuit, HeartHandshake, BellRing, Clock, UserCheck, Mic, Ear, Target, LineChart, MapPin } from "lucide-react";

export default function WhyUs() {
  const specialties = [
    {
      title: "Engaging Classrooms",
      icon: <Sparkles className="text-emerald-dark" />,
      desc: "Interactive environments that make learning truly enjoyable.",
      colSpan: "md:col-span-1"
    },
    {
      title: "Tailored Teaching",
      icon: <Target className="text-emerald-dark" />,
      desc: "Methods adapted to match each child's unique learning style.",
      colSpan: "md:col-span-1"
    },
    {
      title: "EI Trained Educators",
      icon: <HeartHandshake className="text-emerald-dark" />,
      desc: "Teachers trained in Emotional Intelligence to nurture minds deeply.",
      colSpan: "md:col-span-2"
    },
    {
      title: "Everyday Updates",
      icon: <BellRing className="text-emerald-dark" />,
      desc: "Stay connected with daily progress reports on your child.",
      colSpan: "md:col-span-1"
    },
    {
      title: "Flexible Timing",
      icon: <Clock className="text-emerald-dark" />,
      desc: "Schedules designed to fit seamlessly into your busy life.",
      colSpan: "md:col-span-1"
    },
    {
      title: "Individual Attention",
      icon: <UserCheck className="text-emerald-dark" />,
      desc: "Small batches ensuring personalized focus and care.",
      colSpan: "md:col-span-1"
    },
    {
      title: "Festival Celebrations",
      icon: <Mic className="text-emerald-dark" />,
      desc: "Kids practice public speaking while celebrating diverse festivals.",
      colSpan: "md:col-span-1"
    },
    {
      title: "Parent-Centric Approach",
      icon: <Ear className="text-emerald-dark" />,
      desc: "Open to inquiries and adapting based on parent requirements.",
      colSpan: "md:col-span-2"
    },
    {
      title: "Fun Saturdays",
      icon: <BrainCircuit className="text-emerald-dark" />,
      desc: "Special sessions for Eye-Hand Coordination, Skill Development, and Fine Motor Skills.",
      colSpan: "md:col-span-2 lg:col-span-2"
    },
    {
      title: "Recorded Improvements",
      icon: <LineChart className="text-emerald-dark" />,
      desc: "Documented evidence of your child's academic and personal growth.",
      colSpan: "md:col-span-2 lg:col-span-1"
    }
  ];

  return (
    <section id="why-us" className="py-24 relative overflow-hidden bg-mint-50/20">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold text-black mb-4"
          >
            The TTA <span className="text-emerald-dark">Specialty</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-black/70 max-w-2xl mx-auto"
          >
            We go beyond traditional teaching to ignite a lifelong passion for knowledge with our 10 core pillars of excellence.
          </motion.p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          
          {/* Main Quote Block - Spans 2 columns */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 lg:col-span-2 rounded-3xl p-8 md:p-12 bg-emerald-dark relative overflow-hidden group border-none shadow-[0_20px_40px_-15px_rgba(45,106,79,0.5)]"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Quote size={120} className="text-white" />
            </div>
            <div className="relative z-10 flex flex-col justify-center h-full">
              <p className="text-2xl md:text-3xl text-white font-medium leading-snug mb-6">
                &quot;Education is not the filling of a pail, but the lighting of a fire.&quot;
              </p>
              <p className="text-mint-200 font-semibold tracking-wide">— W.B. Yeats</p>
            </div>
          </motion.div>

          {/* Dynamic Grid Mapping */}
          {specialties.map((spec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className={`glass-card rounded-3xl p-6 flex flex-col justify-start hover:-translate-y-1 transition-transform ${spec.colSpan}`}
            >
              <div className="w-12 h-12 rounded-2xl bg-mint-100 flex items-center justify-center mb-4 shadow-sm">
                {spec.icon}
              </div>
              <h3 className="text-xl font-bold text-black mb-2 leading-tight">{spec.title}</h3>
              <p className="text-black/60 text-sm leading-relaxed">
                {spec.desc}
              </p>
            </motion.div>
          ))}
          
          {/* Action Buttons inside Bento Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="md:col-span-2 lg:col-span-1 glass-card rounded-3xl p-6 flex flex-col justify-center items-center gap-4 bg-emerald-dark/5 border-emerald-dark/20 hover:-translate-y-1 transition-transform"
          >
            <h3 className="text-xl font-bold text-emerald-dark mb-2 text-center leading-tight">Visit Us</h3>
            <a
              href="https://www.instagram.com/toppertownacademy2023/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex justify-center items-center gap-2 glass-button-primary px-4 py-3 rounded-2xl font-bold hover:scale-105 transition-transform text-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              Instagram
            </a>
            <a
              href="https://goo.gl/maps/search/Topper+Town+Academy+Ayanavaram"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex justify-center items-center gap-2 bg-mint-200 text-emerald-dark border-emerald-dark/20 px-4 py-3 rounded-2xl font-bold hover:bg-mint-300 hover:scale-105 transition-all text-sm shadow-sm"
            >
              <MapPin size={18} /> Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
