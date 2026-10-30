"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Users,
  Award,
  Sparkles,
  Gift,
  Palette,
  Brain,
  CheckCircle2,
  Clock,
  MapPin,
  ExternalLink,
  ChevronRight,
  MessageCircle,
  HelpCircle,
} from "lucide-react";
import { COMPETITIONS_DATA } from "./ChristmasPopupModal";
import { useIsChristmasEventActive } from "@/utils/christmasEvent";

export default function ChristmasEventSection({ isStandalonePage = false }: { isStandalonePage?: boolean }) {
  const isEventActive = useIsChristmasEventActive();
  const openModalWithSlide = (index: number) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("open-christmas-modal", {
          detail: { slideIndex: index, openRegister: true },
        })
      );
    }
  };

  const openCarousel = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("open-christmas-modal", {
          detail: { openRegister: false },
        })
      );
    }
  };

  if (!isEventActive) {
    if (!isStandalonePage) return null;
    return (
      <section className="py-24 text-center container mx-auto px-6">
        <div className="max-w-xl mx-auto glass-card rounded-3xl p-8 sm:p-12 shadow-xl border border-white">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4 text-2xl">
            🎄
          </div>
          <h2 className="text-2xl font-black text-gray-900 mb-3">
            Christmas Competitions 2026 Concluded
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            Thank you to all participants, parents, and young stars who joined our Christmas Competitions! The event has now concluded. Stay tuned for our upcoming programs and competitions.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/courses"
              className="glass-button-primary px-6 py-2.5 rounded-full text-sm font-semibold"
            >
              Explore Our Courses
            </Link>
            <Link
              href="/contact"
              className="glass-button-ghost px-6 py-2.5 rounded-full text-sm font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="christmas-event" className="py-20 relative overflow-hidden bg-gradient-to-b from-white via-red-50/40 to-mint-50/60">
      {/* Festive Background Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 text-red-700 font-extrabold text-sm border border-red-200 shadow-sm mb-4"
          >
            <Sparkles size={16} className="text-red-600 animate-spin" />
            <span>Christmas Competitions 2026 • Registration Closes 6th Nov</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-4"
          >
            🎄✨ Christmas Competitions 2026 <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-red-600 via-rose-600 to-emerald-700 bg-clip-text text-transparent">
              Paint, Quiz & Spell Bee! 🎅🎁
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto"
          >
            Calling all young stars! Get ready to showcase your talent, win big, and celebrate the festive season.
            Open to anyone, this is the ultimate platform for kids and teens to shine.
            Pick your favorite event (or join all three!) and register today to unwrap the magic of learning and creativity. 🌟
          </motion.p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={openCarousel}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white font-extrabold text-sm shadow-lg shadow-red-500/30 hover:scale-105 transition-all"
            >
              <Gift size={18} /> View Flyers Carousel & Register
            </button>
            <a
              href="https://wa.me/917604974269?text=Hi%20Topper%20Town%20Academy,%20I%20want%20to%20know%20more%20about%20the%20Christmas%20Competitions%202026!"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-dark hover:bg-emerald-900 text-white font-extrabold text-sm shadow-md transition-all hover:scale-105"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* 3 Competition Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {COMPETITIONS_DATA.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="glass-card rounded-3xl overflow-hidden shadow-xl border border-white/80 flex flex-col justify-between group hover:border-red-300 transition-all duration-300"
              >
                <div>
                  {/* Image Flyer Preview */}
                  <div
                    onClick={() => openModalWithSlide(index)}
                    className="relative h-64 w-full bg-slate-900 cursor-pointer overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-red-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-md">
                      ₹{item.fee}/- Fee
                    </div>
                    <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Calendar size={12} /> {item.date}
                    </div>
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1">
                      <Sparkles size={14} className="text-amber-300" /> Click to View Flyer
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                        <Icon size={18} />
                      </div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-black text-gray-900 group-hover:text-red-700 transition-colors leading-snug">
                      {item.name}
                    </h3>

                    {/* Metadata items */}
                    <div className="space-y-2 pt-1 text-xs">
                      <div className="flex items-center gap-2 text-gray-700 font-semibold bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <Users size={16} className="text-emerald-700 flex-shrink-0" />
                        <span><strong>Age:</strong> {item.age}</span>
                      </div>
                      <div className="flex items-start gap-2 text-gray-700 bg-amber-50/60 p-2.5 rounded-xl border border-amber-200/50">
                        <Sparkles size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{item.perks}</span>
                      </div>
                      <div className="flex items-start gap-2 text-gray-700 bg-emerald-50/60 p-2.5 rounded-xl border border-emerald-200/50">
                        <Award size={16} className="text-emerald-700 flex-shrink-0 mt-0.5" />
                        <span className="leading-snug"><strong>Prizes:</strong> {item.prizes}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card CTA */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => openModalWithSlide(index)}
                    className="w-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-extrabold py-3 px-4 rounded-2xl shadow-md flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 text-sm"
                  >
                    <span>Register for {item.shortTitle}</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Important Guidelines & Payment Banner */}
        <div className="mt-14 max-w-4xl mx-auto glass-card rounded-3xl p-6 sm:p-8 border border-white/80 shadow-xl bg-white/80">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-red-600 bg-red-100 px-3 py-1 rounded-full">
                Important Event Details 📌
              </span>
              <h4 className="text-xl font-extrabold text-gray-900">
                How to Register & What to Expect
              </h4>
              <ul className="text-xs sm:text-sm text-gray-700 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Timing & Venue:</strong> Will be informed directly to registered participants.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Study Materials:</strong> Instant material for Quiz & Spell Bee upon registration!</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Registration Deadline:</strong> Closes strictly on <strong>6th November 2026</strong>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Location:</strong> #16, Market Street, Ayanavaram, Chennai.</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-red-600 to-rose-700 text-white p-6 rounded-2xl shadow-lg space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-amber-200 font-extrabold uppercase tracking-wider">
                    Registration Fee
                  </span>
                  <p className="text-3xl font-black">₹100/-</p>
                  <span className="text-[11px] text-white/80">per competition</span>
                </div>
                <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/20">
                  <Gift size={32} className="text-amber-300" />
                </div>
              </div>

              <div className="pt-2 border-t border-white/20 text-xs space-y-1">
                <p className="text-white/90">
                  Google Pay (GPay): <strong className="text-amber-300 font-mono text-sm">7604974269</strong>
                </p>
                <p className="text-white/80 text-[11px]">
                  All participants receive certificates; winners receive medals & mementos!
                </p>
              </div>

              <button
                onClick={openCarousel}
                className="w-full bg-white hover:bg-amber-100 text-red-700 font-black py-2.5 px-4 rounded-xl shadow-md transition-all text-xs sm:text-sm text-center"
              >
                Register Online Now 🚀
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

