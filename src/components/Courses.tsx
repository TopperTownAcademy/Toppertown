"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BookOpen, Brain, Baby, GraduationCap, PenTool, Type, Languages, Palette, School, Award } from "lucide-react";
import React from "react";

const courses = [
  {
    id: 1,
    title: "Phonics",
    description: "Build a strong foundation for reading and spelling.",
    icon: <Type size={32} className="text-emerald-dark" />,
    delay: 0.1,
  },
  {
    id: 2,
    title: "Spoken English",
    description: "Communicate confidently and fluently in any situation.",
    icon: <BookOpen size={32} className="text-emerald-dark" />,
    delay: 0.2,
  },
  {
    id: 3,
    title: "Skill Development",
    description: "Enhance cognitive abilities and essential life skills.",
    icon: <Brain size={32} className="text-emerald-dark" />,
    delay: 0.3,
  },
  {
    id: 4,
    title: "Hindi (Level Exams)",
    description: "Structured curriculum designed for graded level exams.",
    icon: <Languages size={32} className="text-emerald-dark" />,
    delay: 0.4,
  },
  {
    id: 5,
    title: "Reading / Spoken Tamil",
    description: "Learn to speak fluently and confidently in Tamil.",
    icon: <BookOpen size={32} className="text-emerald-dark" />,
    delay: 0.5,
  },
  {
    id: 6,
    title: "Handwriting",
    description: "Improve penmanship and develop clear, beautiful writing.",
    icon: <PenTool size={32} className="text-emerald-dark" />,
    delay: 0.6,
  },
  {
    id: 7,
    title: "Drawing",
    description: "Unlock creativity and imagination from basic to advanced.",
    icon: <Palette size={32} className="text-emerald-dark" />,
    delay: 0.7,
  },
  {
    id: 8,
    title: "Tuition (KG to 8th Std)",
    description: "Personalized academic support across major subjects.",
    icon: <GraduationCap size={32} className="text-emerald-dark" />,
    delay: 0.8,
  },
  {
    id: 9,
    title: "After School Day Care",
    description: "A safe, nurturing environment for your little ones.",
    icon: <Baby size={32} className="text-emerald-dark" />,
    delay: 0.9,
  },
  {
    id: 10,
    title: "Freelancing for Schools & Colleges",
    description: "Conducting professional Spoken English and Phonics classes directly on campuses.",
    icon: <School size={32} className="text-emerald-dark" />,
    delay: 1.0,
  },
  {
    id: 11,
    title: "Teacher's Course",
    description: "Certified Phonics (4 months) and Spoken English (6 months) training courses for educators.",
    icon: <Award size={32} className="text-emerald-dark" />,
    delay: 1.1,
  },
];

const TiltCard = ({ course }: { course: typeof courses[0] }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: course.delay }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => {
          window.location.href = `/#contact?course=${encodeURIComponent(course.title)}`;
        }}
        style={{
          rotateY,
          rotateX,
          transformStyle: "preserve-3d",
        }}
        className="glass-card rounded-3xl p-8 flex flex-col h-full group cursor-pointer relative shadow-lg hover:shadow-2xl transition-shadow duration-300"
      >
        <div 
          className="absolute inset-0 rounded-3xl transition-opacity duration-300 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-white/60 to-transparent pointer-events-none"
          style={{ transform: "translateZ(20px)" }}
        />
        <div 
          style={{ transform: "translateZ(60px)" }} 
          className="mb-6 w-16 h-16 rounded-2xl bg-mint-100 flex items-center justify-center group-hover:scale-110 group-hover:bg-mint-200 transition-all duration-300 shadow-sm"
        >
          {course.icon}
        </div>
        <h3 
          style={{ transform: "translateZ(50px)" }} 
          className="text-2xl font-bold text-black mb-3 drop-shadow-sm"
        >
          {course.title}
        </h3>
        <p 
          style={{ transform: "translateZ(40px)" }} 
          className="text-black/70 leading-relaxed flex-grow"
        >
          {course.description}
        </p>
        <div 
          style={{ transform: "translateZ(60px)" }} 
          className="mt-6 pt-6 border-t border-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <span className="text-emerald-dark font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
            Learn More <span className="text-lg leading-none">→</span>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function Courses() {
  return (
    <section id="courses" className="py-24 relative overflow-hidden bg-mint-50/50">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold text-black mb-4"
          >
            Courses & Programs, One <span className="text-emerald-dark">Destination</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-black/70 max-w-2xl mx-auto"
          >
            Explore our diverse range of programs designed to unlock potential at every stage of life.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {courses.map((course) => (
            <TiltCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
