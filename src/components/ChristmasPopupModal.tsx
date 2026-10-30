"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Users,
  Award,
  Sparkles,
  Gift,
  CheckCircle2,
  Copy,
  Check,
  Send,
  MessageCircle,
  Clock,
  MapPin,
  ExternalLink,
  BookOpen,
  Palette,
  Brain,
  HelpCircle
} from "lucide-react";
import { useIsChristmasEventActive, isChristmasEventActive } from "@/utils/christmasEvent";

export interface CompetitionItem {
  id: string;
  name: string;
  shortTitle: string;
  category: string;
  date: string;
  age: string;
  fee: number;
  theme?: string;
  perks: string;
  prizes: string;
  image: string;
  accentColor: string;
  badgeBg: string;
  icon: typeof Palette;
}

export const COMPETITIONS_DATA: CompetitionItem[] = [
  {
    id: "painting",
    name: "Christmas Painting Competition",
    shortTitle: "Painting",
    category: "Art & Creativity",
    date: "28th November",
    age: "5 to 15 years",
    fee: 100,
    theme: "Christmas Theme",
    perks: "Let your imagination run wild on canvas with colors of joy! Age split: 5-10 yrs & 11-15 yrs.",
    prizes: "Individual participant certificate for all. Winners receive certificate, medal and a memento!",
    image: "/events/christmas-painting.jpg",
    accentColor: "from-red-600 to-rose-700",
    badgeBg: "bg-red-500",
    icon: Palette,
  },
  {
    id: "quiz",
    name: "Christmas Quiz Competition",
    shortTitle: "Quiz",
    category: "Knowledge & Trivia",
    date: "28th November",
    age: "11 to 16 years",
    fee: 100,
    perks: "Register now and get your study material instantly! Test your knowledge and prove you're the ultimate trivia champion.",
    prizes: "Every participant receives a certificate. Winners receive certificate, medal and a memento!",
    image: "/events/christmas-quiz.jpg",
    accentColor: "from-blue-600 to-indigo-700",
    badgeBg: "bg-blue-600",
    icon: Brain,
  },
  {
    id: "spell-bee",
    name: "Christmas Spell Bee Competition",
    shortTitle: "Spell Bee",
    category: "Vocabulary & Language",
    date: "5th December",
    age: "4 to 10 years",
    fee: 100,
    perks: "Register now and get your study materials! Spelling success one festive word at a time.",
    prizes: "Individual certificate for every participant. Winners receive certificate, medal and a memento!",
    image: "/events/christmas-spell-bee.jpg",
    accentColor: "from-amber-500 to-orange-600",
    badgeBg: "bg-amber-600",
    icon: Award,
  },
];

export default function ChristmasPopupModal() {
  const isEventActive = useIsChristmasEventActive();
  const [isOpen, setIsOpen] = useState(false);
  const [hasAutoOpened, setHasAutoOpened] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewMode, setViewMode] = useState<"carousel" | "register" | "success">("carousel");
  const [isPaused, setIsPaused] = useState(false);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    standard: "",
    schoolName: "",
    whatsappNumber: "",
    parentName: "",
    transactionId: "",
  });

  const [selectedCompetitions, setSelectedCompetitions] = useState<string[]>([
    "Christmas Painting Competition"
  ]);

  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [registeredSummary, setRegisteredSummary] = useState<any>(null);
  const [copiedGpay, setCopiedGpay] = useState(false);

  // Auto popup after 1 second
  useEffect(() => {
    if (!isChristmasEventActive()) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
      setHasAutoOpened(true);
    }, 1200);

    // Listen to custom open events from buttons anywhere on the site
    const handleOpenEvent = (e: any) => {
      const detail = e.detail || {};
      if (typeof detail.slideIndex === "number") {
        setCurrentSlide(detail.slideIndex);
        setSelectedCompetitions([COMPETITIONS_DATA[detail.slideIndex].name]);
      }
      if (detail.openRegister) {
        setViewMode("register");
      } else {
        setViewMode("carousel");
      }
      setIsOpen(true);
    };

    window.addEventListener("open-christmas-modal", handleOpenEvent);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("open-christmas-modal", handleOpenEvent);
    };
  }, []);

  // Carousel auto play (every 5 seconds when modal is open and on carousel view)
  useEffect(() => {
    if (!isOpen || viewMode !== "carousel" || isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % COMPETITIONS_DATA.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isOpen, viewMode, isPaused]);

  // Handle keyboard escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomImage) {
          setZoomImage(null);
        } else if (isOpen) {
          setIsOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, zoomImage]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % COMPETITIONS_DATA.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + COMPETITIONS_DATA.length) % COMPETITIONS_DATA.length);
  }, []);

  const handleCompetitionToggle = (compName: string) => {
    setSelectedCompetitions((prev) => {
      if (prev.includes(compName)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter((item) => item !== compName);
      } else {
        return [...prev, compName];
      }
    });
  };

  const handleSelectAllCompetitions = () => {
    if (selectedCompetitions.length === COMPETITIONS_DATA.length) {
      setSelectedCompetitions([COMPETITIONS_DATA[0].name]);
    } else {
      setSelectedCompetitions(COMPETITIONS_DATA.map((c) => c.name));
    }
  };

  const handleCopyGPay = () => {
    navigator.clipboard.writeText("7604974269");
    setCopiedGpay(true);
    setTimeout(() => setCopiedGpay(false), 2500);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus("loading");
    setErrorMessage("");

    try {
      const totalFee = selectedCompetitions.length * 100;
      const res = await fetch("/api/event-registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          selectedCompetitions,
          totalFee,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitStatus("success");
        setRegisteredSummary({
          ...formData,
          selectedCompetitions,
          totalFee,
          whatsappLink: data.whatsappLink,
        });
        setViewMode("success");
      } else {
        setSubmitStatus("error");
        setErrorMessage(data.error || "Submission failed. Please try again or message via WhatsApp.");
      }
    } catch (err) {
      setSubmitStatus("error");
      setErrorMessage("Network error occurred. Please verify your connection or register via WhatsApp.");
    }
  };

  const currentEvent = COMPETITIONS_DATA[currentSlide];
  const calculatedFee = selectedCompetitions.length * 100;

  if (!isEventActive) {
    return null;
  }

  return (
    <>
      {/* Floating Re-Open Button (Visible when closed) */}
      {!isOpen && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="fixed bottom-6 right-6 z-50 flex items-center"
        >
          <button
            onClick={() => {
              setViewMode("carousel");
              setIsOpen(true);
            }}
            className="group relative flex items-center gap-3 px-5 py-3.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-emerald-700 text-white font-bold shadow-2xl shadow-red-500/40 hover:shadow-red-500/60 transition-all duration-300 hover:scale-105 active:scale-95 border-2 border-white/50"
            aria-label="Open Christmas Competitions 2026 Flyer & Registration"
          >
            <span className="text-xl animate-bounce">🎄</span>
            <div className="flex flex-col text-left">
              <span className="text-xs uppercase tracking-wider text-amber-200 font-extrabold flex items-center gap-1">
                <Sparkles size={12} className="animate-spin text-amber-300" /> Christmas 2026
              </span>
              <span className="text-sm font-black drop-shadow-sm leading-tight">
                Paint, Quiz & Spell Bee!
              </span>
            </div>
            <span className="bg-white text-red-600 text-xs px-2.5 py-1 rounded-full font-black uppercase tracking-wider group-hover:bg-amber-300 group-hover:text-red-900 transition-colors shadow-sm ml-1">
              ₹100
            </span>
          </button>
        </motion.div>
      )}

      {/* Main Modal Backdrop & Window */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 30 }}
              transition={{ type: "spring", stiffness: 280, damping: 25 }}
              className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-red-500/30 z-10 my-auto"
            >
              {/* Christmas Decorative Top Ribbon */}
              <div className="relative bg-gradient-to-r from-red-600 via-rose-600 to-emerald-700 px-6 py-4 text-white flex items-center justify-between shadow-md">
                {/* Decorative Festive Sparkle Background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white/20 to-transparent pointer-events-none" />

                <div className="flex items-center gap-3 relative z-10">
                  <span className="text-2xl drop-shadow-sm">🎄</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] uppercase tracking-widest font-black text-amber-200 bg-black/20 px-2 py-0.5 rounded-full">
                        Topper Town Academy
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-100 hidden sm:inline">
                        • Registration Closes: 6th Nov 2026
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-snug drop-shadow-sm flex items-center gap-1.5">
                      Christmas Competitions 2026 🎅
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2 relative z-10">
                  {viewMode !== "carousel" && (
                    <button
                      onClick={() => setViewMode("carousel")}
                      className="text-xs bg-white/20 hover:bg-white/30 text-white font-bold px-3 py-1.5 rounded-full transition-colors flex items-center gap-1"
                    >
                      <ChevronLeft size={16} /> Back to Flyers
                    </button>
                  )}

                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all hover:rotate-90 active:scale-95"
                    aria-label="Close popup"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Modal Body Container */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50">
                {/* VIEW 1: CAROUSEL VIEW */}
                {viewMode === "carousel" && (
                  <div
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    className="flex flex-col gap-5"
                  >
                    {/* Announcement Banner */}
                    <div className="bg-gradient-to-r from-red-50 to-amber-50 border border-red-200/80 rounded-2xl p-3.5 sm:p-4 text-center">
                      <p className="text-xs sm:text-sm font-semibold text-red-950 flex items-center justify-center gap-1.5 flex-wrap">
                        <span>✨</span>
                        <strong className="text-red-700">Open to Anyone!</strong>
                        <span>Pick your favorite event or join all three to unwrap the magic of learning & creativity!</span>
                        <span>🎁</span>
                      </p>
                    </div>

                    {/* Category Selector Tabs */}
                    <div className="grid grid-cols-3 gap-2">
                      {COMPETITIONS_DATA.map((item, idx) => {
                        const IconComponent = item.icon;
                        const isCurrent = currentSlide === idx;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setCurrentSlide(idx)}
                            className={`flex items-center justify-center gap-2 py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                              isCurrent
                                ? "bg-emerald-dark text-white shadow-md scale-[1.02] ring-2 ring-emerald-500/40"
                                : "bg-white text-gray-700 hover:bg-emerald-50 border border-gray-200"
                            }`}
                          >
                            <IconComponent size={16} className={isCurrent ? "text-amber-300" : "text-emerald-700"} />
                            <span className="truncate">{item.shortTitle}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Carousel Card */}
                    <div className="relative bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
                      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[400px]">
                        {/* Flyer Image Preview Column */}
                        <div className="md:col-span-6 bg-slate-900 relative flex items-center justify-center overflow-hidden min-h-[300px] md:min-h-[460px] group">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={currentEvent.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -20 }}
                              transition={{ duration: 0.35 }}
                              className="relative w-full h-full min-h-[320px] md:min-h-[460px] flex items-center justify-center cursor-pointer"
                              onClick={() => setZoomImage(currentEvent.image)}
                            >
                              <Image
                                src={currentEvent.image}
                                alt={currentEvent.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-contain transition-transform duration-500 group-hover:scale-105"
                                priority
                              />

                              {/* Click to Zoom Hint Overlay */}
                              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1 pointer-events-none">
                                <Sparkles size={16} className="text-amber-300" /> Click to view full flyer
                              </div>
                            </motion.div>
                          </AnimatePresence>

                          {/* Navigation Chevrons on Image */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              prevSlide();
                            }}
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-sm transition-all hover:scale-110 z-20"
                            aria-label="Previous flyer"
                          >
                            <ChevronLeft size={22} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              nextSlide();
                            }}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-sm transition-all hover:scale-110 z-20"
                            aria-label="Next flyer"
                          >
                            <ChevronRight size={22} />
                          </button>

                          {/* Image Counter Badge */}
                          <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded-full font-bold">
                            {currentSlide + 1} / {COMPETITIONS_DATA.length}
                          </div>
                        </div>

                        {/* Competition Details Column */}
                        <div className="md:col-span-6 p-5 sm:p-7 flex flex-col justify-between bg-white">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={currentEvent.id}
                              initial={{ opacity: 0, y: 15 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -15 }}
                              transition={{ duration: 0.3 }}
                              className="space-y-4"
                            >
                              {/* Header Badges */}
                              <div className="flex items-center justify-between flex-wrap gap-2">
                                <span className={`text-xs font-black uppercase tracking-wider text-white px-3 py-1 rounded-full ${currentEvent.badgeBg}`}>
                                  {currentEvent.category}
                                </span>
                                <span className="bg-red-50 text-red-700 text-xs font-black px-3 py-1 rounded-full border border-red-200">
                                  Fee: ₹{currentEvent.fee}/-
                                </span>
                              </div>

                              <h3 className="text-xl sm:text-2xl font-black text-gray-900 leading-snug">
                                {currentEvent.name}
                              </h3>

                              {/* Highlight Details Grid */}
                              <div className="grid grid-cols-2 gap-2.5 pt-1">
                                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                                  <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold mb-0.5">
                                    <Calendar size={14} /> Competition Date
                                  </div>
                                  <p className="text-sm font-extrabold text-gray-900">{currentEvent.date}</p>
                                </div>

                                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                                  <div className="flex items-center gap-1.5 text-blue-800 text-xs font-bold mb-0.5">
                                    <Users size={14} /> Age Category
                                  </div>
                                  <p className="text-sm font-extrabold text-gray-900">{currentEvent.age}</p>
                                </div>
                              </div>

                              {/* Perks / Features */}
                              <div className="bg-amber-50/80 border border-amber-200/80 rounded-2xl p-3 text-xs sm:text-sm text-amber-950">
                                <p className="font-semibold leading-relaxed">
                                  <span className="text-amber-700 font-extrabold">🌟 Perk / Theme: </span>
                                  {currentEvent.perks}
                                </p>
                              </div>

                              {/* Prizes Note */}
                              <div className="bg-emerald-50/80 border border-emerald-200/80 rounded-2xl p-3 text-xs sm:text-sm text-emerald-950">
                                <p className="font-semibold leading-relaxed flex items-start gap-1.5">
                                  <Award size={16} className="text-emerald-700 flex-shrink-0 mt-0.5" />
                                  <span>
                                    <strong className="text-emerald-800">Prizes: </strong>
                                    {currentEvent.prizes}
                                  </span>
                                </p>
                              </div>

                              {/* Key Info Reminder */}
                              <div className="text-[11px] text-gray-500 space-y-1">
                                <p className="flex items-center gap-1">
                                  <Clock size={12} className="text-emerald-700" />
                                  Timing & venue informed directly to registered participants.
                                </p>
                                <p className="flex items-center gap-1">
                                  <Sparkles size={12} className="text-red-600" />
                                  GPay Number: <strong>7604974269</strong> • Closes: 6th Nov 2026
                                </p>
                              </div>
                            </motion.div>
                          </AnimatePresence>

                          {/* CTA Buttons in Carousel */}
                          <div className="pt-5 mt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-2.5">
                            <button
                              onClick={() => {
                                setSelectedCompetitions([currentEvent.name]);
                                setViewMode("register");
                              }}
                              className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-extrabold py-3 px-5 rounded-2xl shadow-lg shadow-red-500/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 text-sm"
                            >
                              <Gift size={18} />
                              <span>Register for {currentEvent.shortTitle}</span>
                            </button>

                            <button
                              onClick={() => {
                                setSelectedCompetitions(COMPETITIONS_DATA.map((c) => c.name));
                                setViewMode("register");
                              }}
                              className="bg-emerald-dark hover:bg-emerald-900 text-white font-extrabold py-3 px-4 rounded-2xl shadow-md flex items-center justify-center gap-1.5 transition-all hover:scale-[1.02] active:scale-95 text-xs sm:text-sm whitespace-nowrap"
                            >
                              <span>Join All 3 (₹300)</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Dots indicator */}
                    <div className="flex justify-center items-center gap-2 pt-1">
                      {COMPETITIONS_DATA.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentSlide(idx)}
                          className={`h-2.5 rounded-full transition-all ${
                            currentSlide === idx ? "w-8 bg-red-600" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                          }`}
                          aria-label={`Go to slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* VIEW 2: REGISTRATION FORM */}
                {viewMode === "register" && (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Header Notice */}
                    <div className="bg-gradient-to-r from-red-50 to-emerald-50 p-4 rounded-2xl border border-red-200">
                      <h3 className="text-base sm:text-lg font-black text-gray-900 flex items-center gap-2">
                        <span>📝</span> Participant Registration Form
                      </h3>
                      <p className="text-xs text-gray-600 mt-1">
                        Please provide the required details as specified on the flyers. Spots are filling up fast!
                      </p>
                    </div>

                    {/* Step 1: Competition Selection */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-black uppercase tracking-wider text-gray-700 flex items-center gap-1">
                          <Gift size={14} className="text-red-600" /> Select Competition(s) *
                        </label>
                        <button
                          type="button"
                          onClick={handleSelectAllCompetitions}
                          className="text-xs font-bold text-emerald-700 hover:text-emerald-900 underline"
                        >
                          {selectedCompetitions.length === COMPETITIONS_DATA.length ? "Deselect Others" : "Select All 3 (₹300)"}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {COMPETITIONS_DATA.map((item) => {
                          const isSelected = selectedCompetitions.includes(item.name);
                          const IconComp = item.icon;
                          return (
                            <div
                              key={item.id}
                              onClick={() => handleCompetitionToggle(item.name)}
                              className={`cursor-pointer rounded-2xl p-3 border-2 transition-all flex flex-col justify-between ${
                                isSelected
                                  ? "border-red-600 bg-red-50/70 shadow-sm"
                                  : "border-gray-200 bg-white hover:border-gray-300"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-1.5 font-bold text-xs text-gray-900">
                                  <IconComp size={15} className={isSelected ? "text-red-600" : "text-gray-500"} />
                                  <span>{item.shortTitle}</span>
                                </div>
                                <div
                                  className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                                    isSelected
                                      ? "bg-red-600 border-red-600 text-white"
                                      : "border-gray-300 bg-white"
                                  }`}
                                >
                                  {isSelected && <Check size={14} />}
                                </div>
                              </div>

                              <div className="mt-2 text-[11px] text-gray-600 space-y-0.5">
                                <p>📅 {item.date}</p>
                                <p>👶 Age: {item.age}</p>
                                <p className="font-extrabold text-red-700">₹{item.fee}/-</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Fee Calculation Pill */}
                      <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                        <span className="text-xs font-bold text-emerald-950">
                          Selected: {selectedCompetitions.length} event(s)
                        </span>
                        <span className="text-sm font-black text-emerald-800">
                          Total Registration Fee: ₹{calculatedFee}
                        </span>
                      </div>
                    </div>

                    {/* Step 2: Participant Details Form */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Full Name with Initial <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleFormChange}
                          placeholder="e.g. John Doe S"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 text-sm outline-none bg-white transition-all"
                        />
                      </div>

                      {/* Age */}
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Age (in years) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          name="age"
                          required
                          min="3"
                          max="20"
                          value={formData.age}
                          onChange={handleFormChange}
                          placeholder="e.g. 9"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 text-sm outline-none bg-white transition-all"
                        />
                      </div>

                      {/* Class / Standard */}
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Class / Standard <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="standard"
                          required
                          value={formData.standard}
                          onChange={handleFormChange}
                          placeholder="e.g. 4th Std / 7th Grade"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 text-sm outline-none bg-white transition-all"
                        />
                      </div>

                      {/* School Name */}
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          School Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="schoolName"
                          required
                          value={formData.schoolName}
                          onChange={handleFormChange}
                          placeholder="e.g. Chinmaya Vidyalaya / DAV"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 text-sm outline-none bg-white transition-all"
                        />
                      </div>

                      {/* Phone / WhatsApp */}
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Phone Number (to WhatsApp) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="whatsappNumber"
                          required
                          value={formData.whatsappNumber}
                          onChange={handleFormChange}
                          placeholder="e.g. 9876543210"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 text-sm outline-none bg-white transition-all"
                        />
                      </div>

                      {/* Parent / Guardian Name (Optional) */}
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">
                          Parent / Guardian Name <span className="text-gray-400 font-normal">(Optional)</span>
                        </label>
                        <input
                          type="text"
                          name="parentName"
                          value={formData.parentName}
                          onChange={handleFormChange}
                          placeholder="e.g. Sarah Doe"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:border-red-500 focus:ring-2 focus:ring-red-200 text-sm outline-none bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Step 3: Payment Guidance (GPay ₹100 per competition) */}
                    <div className="bg-amber-50/90 rounded-2xl p-4 border border-amber-300/80 space-y-3">
                      <div className="flex items-start justify-between flex-wrap gap-2">
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                            <span>💳</span> Registration Fee Payment (GPay)
                          </h4>
                          <p className="text-xs text-amber-800 mt-0.5">
                            Fee: ₹100 per competition. Total: <strong>₹{calculatedFee}</strong>
                          </p>
                        </div>

                        {/* Copy GPay Button */}
                        <button
                          type="button"
                          onClick={handleCopyGPay}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-bold text-amber-900 shadow-sm hover:bg-amber-100 transition-colors"
                        >
                          {copiedGpay ? (
                            <>
                              <Check size={14} className="text-emerald-600" /> Copied!
                            </>
                          ) : (
                            <>
                              <Copy size={14} /> Copy GPay: 7604974269
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-3">
                        <div className="w-full sm:flex-1">
                          <input
                            type="text"
                            name="transactionId"
                            value={formData.transactionId}
                            onChange={handleFormChange}
                            placeholder="UPI Reference / Transaction ID (or leave blank if paying later)"
                            className="w-full px-3.5 py-2 rounded-xl border border-amber-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                          />
                        </div>

                        <a
                          href={`upi://pay?pa=7604974269@okaxis&pn=Topper%20Town%20Academy&am=${calculatedFee}&cu=INR`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto px-4 py-2 rounded-xl bg-emerald-dark hover:bg-emerald-900 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                        >
                          <span>Open GPay / UPI App</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>

                      <p className="text-[11px] text-amber-800/90 leading-tight">
                        * You can also complete payment after submitting or send the screenshot directly to our WhatsApp number.
                      </p>
                    </div>

                    {/* Error message */}
                    {errorMessage && (
                      <div className="p-3 bg-red-50 border border-red-300 rounded-xl text-xs text-red-700 font-semibold">
                        {errorMessage}
                      </div>
                    )}

                    {/* Submit & Alternate WhatsApp Register */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button
                        type="submit"
                        disabled={submitStatus === "loading"}
                        className="flex-1 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 disabled:opacity-50 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-lg shadow-red-500/30 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-95 text-sm"
                      >
                        {submitStatus === "loading" ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Submitting Registration...</span>
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            <span>Submit Registration (₹{calculatedFee})</span>
                          </>
                        )}
                      </button>

                      {/* Direct WhatsApp Button */}
                      <a
                        href={`https://wa.me/917604974269?text=${encodeURIComponent(
                          `🎄 *Christmas Competitions 2026 Registration*\n\n` +
                          `Name: ${formData.fullName || "Participant"}\n` +
                          `Age: ${formData.age || "-"}\n` +
                          `Class: ${formData.standard || "-"}\n` +
                          `School: ${formData.schoolName || "-"}\n` +
                          `Phone: ${formData.whatsappNumber || "-"}\n` +
                          `Competitions: ${selectedCompetitions.join(", ")}\n` +
                          `Total Fee: ₹${calculatedFee}\n\n` +
                          `Please confirm my registration slot. Thank you!`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 px-5 rounded-2xl shadow-md flex items-center justify-center gap-2 text-xs sm:text-sm whitespace-nowrap transition-colors"
                      >
                        <MessageCircle size={18} />
                        <span>Instant WhatsApp Register</span>
                      </a>
                    </div>
                  </form>
                )}

                {/* VIEW 3: SUCCESS CONFIRMATION */}
                {viewMode === "success" && registeredSummary && (
                  <div className="text-center py-6 px-4 space-y-6">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle2 size={36} />
                    </div>

                    <div className="space-y-1">
                      <span className="text-2xl">🎉🎄✨</span>
                      <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                        Registration Received!
                      </h3>
                      <p className="text-sm text-gray-600 max-w-md mx-auto">
                        Thank you for registering <strong>{registeredSummary.fullName}</strong> for the Christmas Competitions 2026!
                      </p>
                    </div>

                    {/* Summary Card */}
                    <div className="bg-white rounded-2xl p-5 border border-gray-200 text-left max-w-lg mx-auto shadow-sm space-y-3 text-xs sm:text-sm">
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-500">Participant:</span>
                        <span className="font-bold text-gray-900">{registeredSummary.fullName} ({registeredSummary.age} yrs)</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-500">Class & School:</span>
                        <span className="font-bold text-gray-900">{registeredSummary.standard}, {registeredSummary.schoolName}</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-500">WhatsApp:</span>
                        <span className="font-bold text-gray-900">{registeredSummary.whatsappNumber}</span>
                      </div>
                      <div className="flex justify-between border-b pb-2">
                        <span className="text-gray-500">Competitions:</span>
                        <span className="font-bold text-red-600">{registeredSummary.selectedCompetitions.join(", ")}</span>
                      </div>
                      <div className="flex justify-between font-bold text-emerald-800 text-sm">
                        <span>Total Fee:</span>
                        <span>₹{registeredSummary.totalFee}/-</span>
                      </div>
                    </div>

                    {/* WhatsApp confirmation CTA */}
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 max-w-lg mx-auto text-xs text-emerald-950 space-y-2">
                      <p className="font-semibold">
                        📌 <strong>Important Reminder:</strong> Timing & venue allotments will be sent directly to your WhatsApp number.
                      </p>
                      <p>
                        To ensure fast-track confirmation and receive your Quiz / Spell Bee study material immediately, send your registration receipt on WhatsApp:
                      </p>
                      <a
                        href={registeredSummary.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md transition-colors"
                      >
                        <MessageCircle size={18} /> Confirm on WhatsApp (7604974269)
                      </a>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-center gap-3 pt-2">
                      <button
                        onClick={() => {
                          setFormData({
                            fullName: "",
                            age: "",
                            standard: "",
                            schoolName: "",
                            whatsappNumber: "",
                            parentName: "",
                            transactionId: "",
                          });
                          setViewMode("register");
                        }}
                        className="text-xs font-bold text-emerald-700 hover:underline px-3 py-2"
                      >
                        + Register Another Participant
                      </button>
                      <button
                        onClick={() => setIsOpen(false)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold px-4 py-2 rounded-xl transition-colors"
                      >
                        Close Window
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer Bar */}
              <div className="bg-white border-t border-gray-100 px-6 py-3 flex items-center justify-between text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin size={13} className="text-red-500" />
                  16, Market Street, Ayanavaram, Chennai
                </span>
                <a
                  href="https://wa.me/917604974269"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-emerald-700 hover:underline flex items-center gap-1"
                >
                  <MessageCircle size={13} /> 7604974269
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FULL FLYER ZOOM LIGHTBOX */}
      <AnimatePresence>
        {zoomImage && (
          <div
            onClick={() => setZoomImage(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
          >
            <div className="relative max-w-3xl max-h-[90vh] w-full h-full flex items-center justify-center">
              <Image
                src={zoomImage}
                alt="Enlarged competition flyer"
                fill
                className="object-contain"
              />
              <button
                onClick={() => setZoomImage(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors"
                aria-label="Close zoom"
              >
                <X size={24} />
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

