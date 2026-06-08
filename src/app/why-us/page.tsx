"use client";

import WhyUs from "@/components/WhyUs";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function WhyUsPage() {
  const highlights = [
    "Holistic Development focused on both academic and emotional growth.",
    "Certified Educators with specialized training in child psychology.",
    "Small Batch Sizes ensuring personalized attention for every student.",
    "Activity-Based Learning that moves beyond rote memorization.",
    "Continuous Assessment with detailed progress tracking for parents.",
    "Safe, Nurturing Environment designed to make kids feel at home."
  ];

  return (
    <>
      <div className="pt-24">
        <WhyUs />
      </div>

      {/* Detailed Description Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg md:prose-xl text-black/80 max-w-none"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6 text-center">
              Our <span className="text-emerald-dark">Philosophy</span>
            </h2>
            <p className="leading-relaxed mb-6 text-center">
              At Topper Town Academy, we believe that education is not merely about academic success, but about shaping well-rounded, confident individuals who are prepared for the challenges of tomorrow. Our approach is deeply rooted in understanding the unique potential of every child.
            </p>
            <p className="leading-relaxed text-center mb-12">
              Founded on the principles of emotional intelligence and tailored pedagogy, we have created an ecosystem where students don&apos;t just learn—they thrive. Whether it&apos;s through our engaging phonics sessions, interactive spoken English classes, or our specialized skill development workshops, every moment spent at TTA is designed to be impactful and joyful.
            </p>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-black mb-8 text-center">
              Key <span className="text-emerald-dark">Highlights</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-4 p-6 glass-card rounded-2xl bg-mint-50/50 hover:bg-mint-100 transition-colors">
                  <div className="mt-1 shrink-0">
                    <CheckCircle2 className="text-emerald-dark" size={24} />
                  </div>
                  <p className="text-black/80 font-medium leading-relaxed">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
