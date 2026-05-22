"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, X, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLenis } from "lenis/react";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/config/site-content";

gsap.registerPlugin(ScrollTrigger);

type Service = {
  slug: string;
  title: string;
  description: string;
  extendedDescription: string;
  image: string;
  images: string[];
};

export default function Services({ servicesData }: { servicesData: Service[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
  const lenis = useLenis();

  const handleCloseModal = () => {
    setSelectedService(null);
    setShowInquiryForm(false);
    setFullScreenImage(null);
  };

  const handleCloseLightbox = () => {
    setFullScreenImage(null);
  };

  useEffect(() => {
    if (!sectionRef.current) return;

    cardsRef.current.forEach((card) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );
    });
  }, []);

  // Lock body scroll and pause Lenis when modal or lightbox is open
  useEffect(() => {
    if (selectedService || fullScreenImage) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "unset";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "unset";
      lenis?.start();
    };
  }, [selectedService, fullScreenImage, lenis]);

  // Reset form view when switching services
  useEffect(() => {
    setShowInquiryForm(false);
  }, [selectedService]);

  return (
    <section 
      id="services" 
      ref={sectionRef} 
      className={`relative py-24 md:py-32 px-4 md:px-8 text-luxury-white transition-all duration-500 ${selectedService ? 'z-[100]' : 'z-[2]'}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-sm tracking-[0.3em] uppercase text-luxury-muted mb-4 font-semibold">Offerings</h2>
          <p className="text-4xl md:text-5xl font-light tracking-tighter">
            {siteConfig.services.title} <span className="italic text-luxury-muted">{siteConfig.services.italicWord}</span>
          </p>
          <p className="text-luxury-muted max-w-2xl mx-auto mt-6 font-light leading-relaxed">
            {siteConfig.services.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              onClick={() => setSelectedService(service)}
              className="relative border border-white/10 rounded-lg group transition-colors duration-500 flex flex-col justify-between min-h-[300px] cursor-pointer overflow-hidden hover:border-white/30"
            >
              {/* Background Photo Face */}
              <div className="absolute inset-0 z-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20" />
              </div>

              {/* Card Content */}
              <div className="relative z-10 p-10 lg:p-12 flex flex-col justify-between h-full">
                <div>
                  <span className="text-xs tracking-[0.2em] text-luxury-white/60 mb-6 block drop-shadow-md">0{index + 1}</span>
                  <h3 className="text-2xl font-light tracking-tight mb-4 group-hover:-translate-y-2 transition-transform duration-500">
                    {service.title}
                  </h3>
                  <p className="text-luxury-white/80 font-light leading-relaxed group-hover:-translate-y-2 transition-transform duration-500 delay-75">
                    {service.description}
                  </p>
                </div>

                <div className="mt-12 overflow-hidden flex items-center justify-between">
                  <div className="flex items-center space-x-4 -translate-x-8 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 delay-150">
                    <span className="text-xs uppercase tracking-widest text-luxury-white">View Gallery</span>
                    <ArrowRight size={16} strokeWidth={1} className="text-luxury-white" />
                  </div>
                  <span className="text-xs text-luxury-muted border border-white/10 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    {service.images.length} Photos
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Overlay Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            data-lenis-prevent
            className="fixed inset-0 z-[100] flex items-start md:items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-8 overflow-y-auto"
          >
            <div 
              data-lenis-prevent
              className="relative w-full max-w-6xl h-auto max-h-none md:max-h-[90vh] bg-[#030303] border border-white/10 rounded-xl flex flex-col md:flex-row overflow-hidden shadow-2xl my-auto"
            >

              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-6 right-6 md:top-8 md:right-8 z-20 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10"
              >
                <X size={20} />
              </button>

              {/* Left Side: Elegant Text */}
              <div className="w-full md:w-1/3 p-8 md:p-14 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10 z-10 bg-[#030303] overflow-y-auto">
                <div>
                  <span className="text-xs tracking-[0.3em] uppercase text-luxury-muted font-semibold block mb-4">
                    {showInquiryForm ? "Inquiry" : "Gallery"}
                  </span>
                  <h3 className="text-3xl md:text-4xl font-light tracking-tighter mb-8">
                    {selectedService.title}
                  </h3>
                  <p className="text-luxury-white/80 font-light leading-relaxed text-sm md:text-base">
                    {selectedService.extendedDescription}
                  </p>
                </div>

                <div className="mt-12 pt-12 border-t border-white/10 space-y-3">
                  {showInquiryForm ? (
                    <button
                      onClick={() => setShowInquiryForm(false)}
                      className="inline-flex items-center justify-center w-full border border-white/20 text-luxury-white px-8 py-4 text-xs tracking-widest uppercase font-semibold hover:bg-white/5 transition-colors gap-2"
                    >
                      <ChevronLeft size={14} />
                      Back to Gallery
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowInquiryForm(true)}
                      className="inline-flex items-center justify-center w-full bg-luxury-white text-luxury-black px-8 py-4 text-xs tracking-widest uppercase font-semibold hover:bg-luxury-beige transition-colors"
                    >
                      Inquire Now
                    </button>
                  )}
                </div>
              </div>

              {/* Right Side: Photo Grid or Inquiry Form */}
              <div className="w-full md:w-2/3 p-6 md:p-10 bg-[#0a0a0a] overflow-y-auto">
                <AnimatePresence mode="wait">
                  {showInquiryForm ? (
                    <motion.div
                      key="inquiry-form"
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.35 }}
                    >
                      <div className="mb-8">
                        <h4 className="text-2xl font-light tracking-tighter mb-2">Book Your Session</h4>
                        <p className="text-luxury-muted text-sm font-light">Fill in your details and we&apos;ll get back to you within 24 hours.</p>
                      </div>
                      <ContactForm
                        prefilledService={selectedService.slug}
                        onClose={handleCloseModal}
                        isOverlay={true}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="photo-grid"
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.35 }}
                    >
                      {selectedService.images.length > 0 ? (
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                          {selectedService.images.map((img, i) => (
                            <div 
                              key={i} 
                              onClick={() => setFullScreenImage(img)}
                              className="relative aspect-[4/5] rounded overflow-hidden group cursor-zoom-in"
                            >
                              <img
                                src={img}
                                alt={`${selectedService.title} photo ${i + 1}`}
                                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
                              />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="h-full w-full min-h-[400px] flex flex-col items-center justify-center text-center py-20 border border-dashed border-white/10 rounded-lg">
                          <p className="text-luxury-muted font-light italic mb-2">Portfolio updating...</p>
                          <p className="text-xs tracking-widest uppercase text-luxury-white/40">
                            Drop photos into /public/images/services/{selectedService.slug}/
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Immersive Lightbox Overlay */}
      <AnimatePresence>
        {fullScreenImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
          >
            <button
              onClick={handleCloseLightbox}
              className="absolute top-8 right-8 z-50 text-white hover:scale-110 transition-transform"
            >
              <X size={40} strokeWidth={1} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full h-full flex items-center justify-center"
            >
              <img
                src={fullScreenImage}
                alt="Full size view"
                className="max-w-full max-h-full object-contain shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
