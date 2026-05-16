"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site-content";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const testimonialsData = siteConfig.testimonials.items;
  const sectionRef = useRef<HTMLElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className="relative z-[2] py-24 md:py-32 px-4 md:px-8 text-luxury-white text-center flex justify-center items-center overflow-hidden">
      
      {/* Background Image Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={testimonialsData[currentIndex].image} 
            alt="Testimonial background" 
            className="w-full h-full object-cover opacity-30"
          />
          {/* Dark gradient overlay so the white text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/60 to-luxury-black/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="max-w-4xl mx-auto w-full relative z-10">
        <div className="mb-12">
          <span className="text-xs tracking-[0.3em] uppercase text-luxury-white/60 font-semibold drop-shadow-md">
            {siteConfig.testimonials.title} <span className="italic">{siteConfig.testimonials.italicWord}</span>
          </span>
        </div>

        <div className="relative h-[300px] md:h-[220px] flex items-center justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
              className="absolute inset-0 flex flex-col items-center justify-center drop-shadow-2xl"
            >
              <h3 className="text-xl md:text-3xl lg:text-4xl font-light tracking-tighter leading-relaxed italic mb-8">
                &quot;{testimonialsData[currentIndex].quote}&quot;
              </h3>
              <div>
                <p className="text-sm tracking-widest uppercase font-semibold">
                  {testimonialsData[currentIndex].author}
                </p>
                <p className="text-xs tracking-widest uppercase text-luxury-white/60 mt-1">
                  {testimonialsData[currentIndex].location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center space-x-3 mt-12">
          {testimonialsData.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1 transition-all duration-500 rounded-full ${
                i === currentIndex ? "w-8 bg-luxury-white" : "w-2 bg-luxury-white/30"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
