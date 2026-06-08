"use client";

import { motion } from "framer-motion";
import { Star, Quote, Pencil } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sujatha R.",
      role: "Phonics Program",
      content: "The phonics classes are amazing! My 5-year-old is now reading words effortlessly and her confidence has grown so much.",
      rating: 5,
    },
    {
      name: "Arun Karthik",
      role: "Spoken English",
      content: "Helped me crack my campus interview. The interview tips and communication training were top-notch and incredibly practical.",
      rating: 5,
    },
    {
      name: "Murali K.",
      role: "Skill Development",
      content: "My son's confidence and public speaking skills have grown tremendously since joining the weekend skill development batches.",
      rating: 5,
    },
    {
      name: "Priya S.",
      role: "Hindi (Level Exams)",
      content: "Very structured Hindi classes. My daughter cleared her Prathamic exam with ease thanks to the excellent tutoring.",
      rating: 5,
    },
    {
      name: "John D.",
      role: "Reading / Spoken Tamil",
      content: "As a non-native, the conversational Tamil classes were exactly what I needed to survive and thrive in Chennai.",
      rating: 5,
    },
    {
      name: "Meena M.",
      role: "Handwriting",
      content: "The handwriting classes are excellent. My son's cursive writing has improved significantly and it reflects in his school grades.",
      rating: 5,
    },
    {
      name: "Suresh P.",
      role: "Drawing",
      content: "A creative and fun environment. My child loves the drawing sessions every Tuesday and has even started a mini portfolio!",
      rating: 5,
    },
    {
      name: "Lakshmi V.",
      role: "Tuition (KG to 8th Std)",
      content: "The personalized tuition classes have really helped my kids improve their math and science grades dramatically.",
      rating: 5,
    },
    {
      name: "Vidya N.",
      role: "After School Day Care",
      content: "A very safe and nurturing day care. I have complete peace of mind while at work knowing my child is in good hands.",
      rating: 5,
    }
  ];

  return (
    <section className="py-24 bg-mint-50/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-mint-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-20 -translate-y-1/2 translate-x-1/4"></div>

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-black mb-4"
          >
            Real Reviews From <span className="text-emerald-dark">Our Community</span>
          </motion.h2>
          <p className="text-lg text-black/70 max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Read the success stories and experiences from the amazing parents and students at Topper Town Academy.
          </p>
        </div>
      </div>

      {/* Infinite Auto Carousel */}
      <div className="relative flex overflow-hidden py-4 w-full">
        {/* Left Gradient Fade */}
        <div className="absolute top-0 left-0 w-24 md:w-64 h-full bg-gradient-to-r from-mint-50/90 to-transparent z-10 pointer-events-none"></div>

        <motion.div
          className="flex gap-8 px-4 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...testimonials, ...testimonials].map((testimonial, idx) => (
            <div
              key={idx}
              className="w-[320px] md:w-[400px] shrink-0 glass-card rounded-3xl p-8 bg-white/70 relative group flex flex-col h-full"
            >
              <div className="absolute top-6 right-6 text-mint-200 opacity-50 group-hover:opacity-100 transition-opacity">
                <Quote size={40} className="fill-current" />
              </div>

              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="fill-current" />
                ))}
              </div>

              <p className="text-black/80 font-medium leading-relaxed mb-8 italic relative z-10 flex-grow">
                &quot;{testimonial.content}&quot;
              </p>

              <div className="flex items-center gap-4 mt-auto border-t border-black/5 pt-6">
                <div className="w-12 h-12 rounded-full bg-emerald-dark/10 flex items-center justify-center text-emerald-dark font-bold text-xl uppercase shrink-0">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-black text-sm md:text-base">{testimonial.name}</h4>
                  <p className="text-xs md:text-sm text-black/60 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Right Gradient Fade */}
        <div className="absolute top-0 right-0 w-24 md:w-64 h-full bg-gradient-to-l from-mint-50/90 to-transparent z-10 pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-6 mt-16 text-center relative z-10">
        <a
          href="https://www.google.com/search?q=Topper+Town+Academy+Ayanavaram+Chennai"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 glass-button-primary px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform"
        >
          <Pencil size={20} /> Write a Review
        </a>
      </div>
    </section>
  );
}
