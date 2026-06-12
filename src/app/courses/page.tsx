"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Calendar, IndianRupee, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function CoursesPage() {
  const courses = [
    {
      title: "Phonics",
      icon: "Aa",
      description: "Build an unbreakable foundation in reading and spelling with our comprehensive phonics program.",
      color: "from-mint-100 to-mint-200",
      features: ["Letter Sounds", "Blending & Segmenting", "Reading Fluency"],
      pricing: "Contact for pricing",
      schedule: "Flexible batches available"
    },
    {
      title: "Spoken English",
      icon: "🗣️",
      description: "Master the English language with immersive conversational practice tailored specifically for college students and working professionals.",
      color: "from-emerald-dark/10 to-emerald-dark/20",
      features: ["Interview Tips and Guidelines", "Speaking and Listening", "Skill Development", "English Communication Training"],
      pricing: "Offers: ₹250 Off (College Students) | ₹200 Off (Working Professionals)",
      schedule: "Limited Slots Available"
    },
    {
      title: "Skill Development",
      icon: "🚀",
      description: "Equip yourself with essential soft skills for real-world success.",
      color: "from-mint-50 to-mint-100",
      features: ["Public Speaking", "Leadership", "Critical Thinking"],
      pricing: "Contact for pricing",
      schedule: "Weekend batches"
    },
    {
      title: "Hindi (Level Exams)",
      icon: "अ",
      description: "Structured curriculum designed for graded level exams.",
      color: "from-emerald-dark/5 to-emerald-dark/10",
      features: ["Parichaya to Praveen Uttarardh", "Grammar & Vocabulary", "Exam Preparation"],
      pricing: "Level-based pricing",
      schedule: "3 Days a Week | 1 Hr Class"
    },
    {
      title: "Reading / Spoken Tamil",
      icon: "தமிழ்",
      description: "Learn to speak fluently and confidently in Tamil.",
      color: "from-mint-100 to-mint-200",
      features: ["Conversational Tamil", "Basic Reading & Writing", "Cultural Nuances"],
      pricing: "Contact for pricing",
      schedule: "Flexible batches available"
    },
    {
      title: "Handwriting",
      icon: "✍️",
      description: "Hold your pencil right, make your future bright. Improve legibility, speed, and neatness across level exams.",
      color: "from-emerald-dark/10 to-emerald-dark/20",
      features: ["Flexible Hours", "Carefully Embraced", "Level Exams"],
      pricing: "Level 1: 1200/- | Level 2: 1500/-",
      schedule: "Flexible Timing"
    },
    {
      title: "Drawing",
      icon: "🎨",
      description: "Every big artist started with a small doodle. Unlock creativity and imagination from basic to advanced.",
      color: "from-mint-50 to-mint-100",
      features: ["Basic Shapes", "Shading & Perspective", "Level 1 to 5 Portfolio"],
      pricing: "Levels 1 to 5 (1300/- to 2000/-)",
      schedule: "Tuesday & Thursday (6:30 PM to 7:30 PM)"
    },
    {
      title: "Tuition (KG to 8th Std)",
      icon: "📚",
      description: "Personalized academic support across all major subjects.",
      color: "from-emerald-dark/5 to-emerald-dark/10",
      features: ["All Subjects", "Homework Help", "Exam Prep"],
      pricing: "Monthly Fee structure",
      schedule: "Daily evening batches"
    },
    {
      title: "After School Day Care",
      icon: "🧸",
      description: "A safe, nurturing, and fun environment for your little ones.",
      color: "from-mint-100 to-mint-200",
      features: ["Safe Environment", "Engaging Activities", "Snack Time"],
      pricing: "Contact for pricing",
      schedule: "After school hours till 7:00 PM"
    },
    {
      title: "Freelancing for Schools & Colleges",
      icon: "🏫",
      description: "Bringing our premium Spoken English and Phonics programs directly to schools and colleges.",
      color: "from-emerald-dark/10 to-emerald-dark/20",
      features: ["Customized Spoken English syllabus", "Fun & interactive Phonics classes", "Experienced visiting faculty", "Institutional collaboration"],
      pricing: "Contact for Institutional Pricing",
      schedule: "Flexible schedules aligned with institution hours"
    },
    {
      title: "Teacher's Course",
      icon: "🎓",
      description: "Enhance your career as an educator with our specialized, certified training courses.",
      color: "from-mint-50 to-mint-100",
      features: [
        "Phonics classes (4months) - Certified course.",
        "Spoken English classes (6months)- Certified course.",
        "Modern pedagogy & teaching methods",
        "Certification upon completion"
      ],
      pricing: "Contact for pricing",
      schedule: "Flexible batches available"
    },
  ];

  return (
    <div className="w-full bg-mint-50/30 pb-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 flex flex-col justify-center overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-mint-400 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="text-center relative z-10 p-8 max-w-4xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-extrabold text-black tracking-tight mb-6"
          >
            Academy Courses <span className="text-emerald-dark">Overview</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-black/70 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Explore our comprehensive suite of courses and institutional programs, designed to nurture potential across all ages.
          </motion.p>
        </div>
      </section>

      {/* Deep Details List */}
      <section className="px-4 md:px-8 max-w-6xl mx-auto relative z-10 space-y-12">
        {courses.map((course, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-[2.5rem] p-8 md:p-12 bg-white/80 relative overflow-hidden group shadow-lg border border-mint-100"
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Left column: Icon & Title */}
              <div className="md:w-1/3 flex flex-col items-center md:items-start text-center md:text-left">
                <div className={`w-24 h-24 rounded-[2rem] bg-gradient-to-br ${course.color} flex items-center justify-center text-5xl font-bold text-emerald-dark shadow-inner mb-6`}>
                  {course.icon}
                </div>
                <h2 className="text-3xl font-extrabold text-black mb-4">{course.title}</h2>
                <p className="text-black/70 leading-relaxed text-lg mb-6">
                  {course.description}
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 glass-button-primary px-6 py-3 rounded-full font-bold text-base mt-auto">
                  Enquire Now <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Right column: Details */}
              <div className="md:w-2/3 w-full bg-mint-50/50 rounded-3xl p-8 border border-emerald-dark/10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Features */}
                  <div>
                    <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
                      <CheckCircle2 className="text-emerald-dark w-6 h-6" /> Key Features
                    </h3>
                    <ul className="space-y-3">
                      {course.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-dark mt-2 shrink-0" />
                          <span className="text-black/80 font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Schedule & Pricing */}
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
                        <Calendar className="text-emerald-dark w-6 h-6" /> Schedule
                      </h3>
                      <p className="text-black/80 font-medium bg-white px-4 py-3 rounded-xl border border-mint-100 shadow-sm">
                        {course.schedule}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-black mb-4 flex items-center gap-2">
                        <IndianRupee className="text-emerald-dark w-6 h-6" /> Pricing & Offers
                      </h3>
                      <p className="text-emerald-dark font-bold bg-white px-4 py-3 rounded-xl border border-mint-100 shadow-sm">
                        {course.pricing}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

    </div>
  );
}
