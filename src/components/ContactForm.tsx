"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/config/site-content";

interface ContactFormProps {
  prefilledService?: string;
  onClose?: () => void;
  isOverlay?: boolean;
}

export default function ContactForm({ prefilledService, onClose, isOverlay = false }: ContactFormProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    serviceType: "",
    eventDate: "",
    location: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  // Pre-fill the service when the prop changes
  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, serviceType: prefilledService }));
    }
  }, [prefilledService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          serviceType: "",
          eventDate: "",
          location: "",
          message: "",
        });
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error("Server returned error:", response.status, errorData);
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission fetch error:", error);
      setStatus("error");
    }
  };

  return (
    <div className={`${isOverlay ? "" : "bg-white/5 p-8 md:p-12 border border-white/10 rounded-sm"} relative overflow-hidden`}>
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div 
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`${isOverlay ? "" : "absolute inset-0"} flex flex-col items-center justify-center text-center p-8 ${isOverlay ? "" : "bg-luxury-black/95 backdrop-blur-md z-20"}`}
          >
            <div className="w-16 h-16 border border-white rounded-full flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl font-light mb-4">Message Received</h3>
            <p className="text-luxury-muted font-light">Thank you for your inquiry. Our team will review your details and get back to you shortly.</p>
            <div className="flex gap-4 mt-8">
              <button 
                onClick={() => setStatus("idle")}
                className="border-b border-white/30 pb-1 text-xs uppercase tracking-widest hover:border-white transition-colors"
              >
                Send another inquiry
              </button>
              {onClose && (
                <button 
                  onClick={onClose}
                  className="border-b border-white/30 pb-1 text-xs uppercase tracking-widest hover:border-white transition-colors"
                >
                  Close
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.form 
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit} 
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <input 
                  type="text" 
                  name="firstName" 
                  value={formData.firstName} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-luxury-white placeholder-transparent focus:outline-none focus:border-white transition-colors peer"
                  placeholder="First Name"
                />
                <label className="pointer-events-none absolute left-0 -top-3.5 text-xs text-luxury-muted transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-luxury-muted/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-luxury-muted">
                  First Name *
                </label>
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  name="lastName" 
                  value={formData.lastName} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-luxury-white placeholder-transparent focus:outline-none focus:border-white transition-colors peer"
                  placeholder="Last Name"
                />
                <label className="pointer-events-none absolute left-0 -top-3.5 text-xs text-luxury-muted transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-luxury-muted/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-luxury-muted">
                  Last Name *
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-luxury-white placeholder-transparent focus:outline-none focus:border-white transition-colors peer"
                  placeholder="Email Address"
                />
                <label className="pointer-events-none absolute left-0 -top-3.5 text-xs text-luxury-muted transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-luxury-muted/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-luxury-muted">
                  Email Address *
                </label>
              </div>
              <div className="relative">
                <input 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-luxury-white placeholder-transparent focus:outline-none focus:border-white transition-colors peer"
                  placeholder="Phone Number"
                />
                <label className="pointer-events-none absolute left-0 -top-3.5 text-xs text-luxury-muted transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-luxury-muted/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-luxury-muted">
                  Phone Number *
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <select 
                  name="serviceType" 
                  value={formData.serviceType} 
                  onChange={handleChange} 
                  required
                  className="w-full bg-transparent border-b border-white/20 py-3 text-luxury-white focus:outline-none focus:border-white transition-colors appearance-none"
                >
                  <option value="" disabled className="bg-luxury-black text-luxury-muted">Select a Service *</option>
                  {siteConfig.services.items.map((service) => (
                    <option key={service.slug} value={service.slug} className="bg-luxury-black">
                      {service.title}
                    </option>
                  ))}
                  <option value="other" className="bg-luxury-black">Other</option>
                </select>
              </div>
              <div className="relative">
                <input 
                  type="date" 
                  name="eventDate" 
                  value={formData.eventDate} 
                  onChange={handleChange} 
                  className="w-full bg-transparent border-b border-white/20 py-3 text-luxury-white focus:outline-none focus:border-white transition-colors [color-scheme:dark]"
                />
              </div>
            </div>

            <div className="relative">
              <input 
                type="text" 
                name="location" 
                value={formData.location} 
                onChange={handleChange} 
                className="w-full bg-transparent border-b border-white/20 py-3 text-luxury-white placeholder-transparent focus:outline-none focus:border-white transition-colors peer"
                placeholder="Event Venue / Location"
              />
              <label className="pointer-events-none absolute left-0 -top-3.5 text-xs text-luxury-muted transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-luxury-muted/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-luxury-muted">
                Event Venue / Location
              </label>
            </div>

            <div className="relative">
              <textarea 
                name="message" 
                value={formData.message} 
                onChange={handleChange} 
                required 
                rows={4}
                className="w-full bg-transparent border-b border-white/20 py-3 text-luxury-white placeholder-transparent focus:outline-none focus:border-white transition-colors peer resize-none"
                placeholder="Tell us about your vision..."
              />
              <label className="pointer-events-none absolute left-0 -top-3.5 text-xs text-luxury-muted transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-luxury-muted/50 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-luxury-muted">
                Tell us about your vision... *
              </label>
            </div>

            {status === "error" && (
              <p className="text-red-400 text-sm">There was an error sending your message. Please try again or email us directly.</p>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={status === "loading"}
              type="submit"
              className={`w-full bg-luxury-white text-luxury-black py-4 uppercase tracking-widest text-sm font-semibold mt-8 transition-colors ${status === "loading" ? "opacity-50 cursor-not-allowed" : "hover:bg-luxury-beige"}`}
            >
              {status === "loading" ? "Submitting..." : "Submit Inquiry"}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
