"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "What age groups do you cater to?",
      answer: "We offer courses for everyone! From toddlers joining our Day Care and Pre-KG programs to college students and adults enrolling in our Spoken English and Skill Development classes."
    },
    {
      question: "Are your teachers certified and trained?",
      answer: "Yes, our educators are highly qualified and specially trained in Emotional Intelligence (EI) to nurture your child's mind deeply and ensure a positive learning environment."
    },
    {
      question: "What are your operating hours?",
      answer: "We offer flexible timings tailored to fit into your busy schedule. Specific class timings vary by course, and we try our best to accommodate parent requirements."
    },
    {
      question: "Do you offer trial classes?",
      answer: "Yes! We encourage you to contact us to book a trial class so you can experience our engaging teaching methods firsthand before enrolling."
    },
    {
      question: "How do you track a student's progress?",
      answer: "We believe in everyday updates. We provide daily progress reports and maintain recorded improvements to document your child's academic and personal growth over time."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-black mb-4"
          >
            Frequently Asked <span className="text-emerald-dark">Questions</span>
          </motion.h2>
          <p className="text-lg text-black/70 max-w-2xl mx-auto">
            Got questions? We&apos;ve got answers. Here are some of the most common inquiries we receive from parents and students.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-mint-200 rounded-2xl overflow-hidden bg-mint-50/30"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="font-bold text-lg text-black pr-4">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-8 h-8 rounded-full bg-mint-100 flex items-center justify-center shrink-0 text-emerald-dark"
                >
                  <ChevronDown size={20} />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-black/70 leading-relaxed border-t border-mint-200/50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
