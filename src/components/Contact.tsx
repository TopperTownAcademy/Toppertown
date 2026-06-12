"use client";

import { useState, useEffect } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    course: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const courseParam = params.get("course");
      if (courseParam) {
        setFormData(prev => ({ ...prev, course: courseParam }));
      }
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          phone: formData.phone,
          email: formData.email,
          course: formData.course,
          message: formData.message
        })
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ firstName: "", lastName: "", phone: "", email: "", course: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto glass-card rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Contact Info (Left Side) */}
          <div className="w-full md:w-5/12 bg-emerald-dark p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-mint-400 rounded-full mix-blend-overlay filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-mint-400 rounded-full mix-blend-overlay filter blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Get in Touch</h2>
              <p className="text-mint-100 mb-10 leading-relaxed">
                Ready to start your learning journey? Contact us today and let&apos;s discuss how we can help you achieve your goals.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-md border border-white/20">
                    <MapPin size={24} className="text-mint-200" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Address</h4>
                    <a 
                      href="https://maps.app.goo.gl/buy8sg1HZNSVKW9R9" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-mint-100 mt-1 block hover:text-white hover:underline transition-colors"
                    >
                      #16, Market Street,<br/>Ayanavaram, Chennai
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-md border border-white/20">
                    <Phone size={24} className="text-mint-200" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Phone / WhatsApp</h4>
                    <a 
                      href="https://wa.me/917604974269" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-mint-100 mt-1 block hover:text-white hover:underline transition-colors"
                    >
                      +91 76049 74269
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 backdrop-blur-md border border-white/20">
                    <Mail size={24} className="text-mint-200" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Email</h4>
                    <p className="text-mint-100 mt-1">toppertown2000@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Right Side) */}
          <div className="w-full md:w-7/12 p-10 md:p-14 bg-mint-50/50 backdrop-blur-xl">
            <h3 className="text-2xl font-bold text-black mb-6">Send us a Message</h3>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-black/70">First Name *</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full neu-input px-4 py-3 rounded-xl text-black"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-black/70">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full neu-input px-4 py-3 rounded-xl text-black"
                    placeholder="Doe"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-black/70">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full neu-input px-4 py-3 rounded-xl text-black"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-black/70">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full neu-input px-4 py-3 rounded-xl text-black"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="course" className="text-sm font-medium text-black/70">Interested Course</label>
                <select 
                  id="course" 
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full neu-input px-4 py-3 rounded-xl text-black appearance-none cursor-pointer"
                >
                  <option value="">Select a Course</option>
                  <option value="Phonics">Phonics</option>
                  <option value="Spoken English">Spoken English</option>
                  <option value="Skill Development">Skill Development</option>
                  <option value="Hindi (Level Exams)">Hindi (Level Exams)</option>
                  <option value="Reading / Spoken Tamil">Reading / Spoken Tamil</option>
                  <option value="Handwriting">Handwriting</option>
                  <option value="Drawing">Drawing</option>
                  <option value="Tuition (KG to 8th Std)">Tuition (KG to 8th Std)</option>
                  <option value="After School Day Care">After School Day Care</option>
                  <option value="Freelancing for Schools & Colleges">Freelancing for Schools & Colleges</option>
                  <option value="Teacher's Course">Teacher's Course</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-black/70">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full neu-input px-4 py-3 rounded-xl text-black resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={status === "loading"}
                className="w-full glass-button-primary py-4 rounded-xl text-lg font-semibold flex items-center justify-center gap-2 mt-4 shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Sending..." : "Send Message"} <Send size={20} />
              </button>

              {status === "success" && (
                <div className="mt-4 p-4 bg-emerald-100 text-emerald-800 rounded-xl flex items-center gap-2">
                  <CheckCircle2 size={20} />
                  <span>Message sent successfully! We will get back to you soon.</span>
                </div>
              )}
              {status === "error" && (
                <div className="mt-4 p-4 bg-red-100 text-red-800 rounded-xl flex items-center gap-2">
                  <AlertCircle size={20} />
                  <span>Something went wrong. Please try again later.</span>
                </div>
              )}
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
