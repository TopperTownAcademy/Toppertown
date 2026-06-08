"use client";

import Contact from "@/components/Contact";
import { motion } from "framer-motion";
import { History, Users, Heart, Sparkles, MapPin } from "lucide-react";

export default function ContactPage() {
  const milestones = [
    {
      year: "2019",
      title: "The Journey Begins",
      desc: "Started online with just 3 kids.",
      icon: <History size={24} className="text-emerald-dark" />
    },
    {
      year: "Growth",
      title: "Expanding Horizons",
      desc: "Worked with more than 500 kids and 200+ adults.",
      icon: <Users size={24} className="text-emerald-dark" />
    },
    {
      year: "Success",
      title: "Happy Moments",
      desc: "Countless happy and satisfied customers.",
      icon: <Heart size={24} className="text-emerald-dark" />
    },
    {
      year: "2023",
      title: "Offline Expansion",
      desc: "Started offline classes with just 4 kids.",
      icon: <MapPin size={24} className="text-emerald-dark" />
    },
    {
      year: "Today",
      title: "Making Lives Better",
      desc: "Still making hundreds of little lives get better every single day.",
      icon: <Sparkles size={24} className="text-emerald-dark" />
    }
  ];

  return (
    <>
      {/* About Us Story Section */}
      <section className="pt-32 pb-12 bg-mint-50/20 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-extrabold text-black mb-4"
            >
              Our <span className="text-emerald-dark">Story</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-black/70 max-w-2xl mx-auto"
            >
              From humble beginnings to shaping hundreds of futures. Here is how Topper Town Academy grew.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {milestones.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-3xl p-6 relative group hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="absolute top-0 right-0 px-4 py-2 bg-emerald-dark text-white font-bold text-sm rounded-bl-2xl rounded-tr-3xl shadow-md">
                  {item.year}
                </div>
                <div className="w-14 h-14 rounded-2xl bg-mint-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                <p className="text-black/70 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <div>
        <Contact />
      </div>
    </>
  );
}
