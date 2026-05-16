"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site-content";

gsap.registerPlugin(ScrollTrigger);

const MotionImage = motion.create(Image);

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const { videoPath, imagePath, images } = siteConfig.home.hero;
  const hasSlideshow = !videoPath && !imagePath && images && images.length > 0;

  useEffect(() => {
    if (!textRef.current) return;

    // GSAP text reveal animation
    const textLines = textRef.current.querySelectorAll('.reveal-text');

    gsap.fromTo(
      textLines,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 2.2,
        stagger: 0.35,
        ease: "power4.out",
        delay: 0.2,
      }
    );

    // Slideshow interval
    if (hasSlideshow) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [hasSlideshow, images?.length]);

  return (
    <section ref={heroRef} className="relative z-[2] h-screen w-full overflow-hidden bg-black">
      {/* Background Container with Parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />

        {/* Priority 1: Video */}
        {videoPath && (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover grayscale-[20%]"
          >
            <source src={videoPath} type="video/mp4" />
          </video>
        )}

        {/* Priority 2: Single Image */}
        {!videoPath && imagePath && (
          <Image
            src={imagePath}
            alt={siteConfig.home.hero.title}
            fill
            priority
            className="w-full h-full object-cover object-center grayscale-[20%]"
          />
        )}

        {/* Priority 3: Slideshow */}
        {hasSlideshow && (
          <AnimatePresence>
            <MotionImage
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              src={images[currentImageIndex]}
              alt={`${siteConfig.home.hero.title} Slideshow`}
              fill
              priority
              className="absolute inset-0 w-full h-full object-cover object-center grayscale-[20%]"
            />
          </AnimatePresence>
        )}
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4"
      >
        <div ref={textRef} className="flex flex-col items-center space-y-4 overflow-hidden">
          <div className="overflow-hidden pb-2">
            <h1 className="reveal-text text-5xl md:text-7xl lg:text-8xl font-display font-light tracking-tight text-luxury-white">
              {siteConfig.home.hero.title}
            </h1>
          </div>
          <div className="overflow-hidden pb-4">
            <h1 className="reveal-text text-5xl md:text-7xl lg:text-8xl font-display font-light tracking-tight text-luxury-white italic">
              {siteConfig.home.hero.italicWord}.
            </h1>
          </div>
          <div className="overflow-hidden mt-6">
            <p className="reveal-text max-w-lg mx-auto text-xs md:text-sm tracking-[0.25em] uppercase text-luxury-white/70 font-light leading-relaxed">
              {siteConfig.home.hero.subtitle}
            </p>
          </div>
          <div className="overflow-hidden pt-10">
            <motion.a
              href="/portfolio"
              className="reveal-text inline-block relative overflow-hidden group border border-white/20 px-10 py-4 uppercase tracking-widest text-xs hover:border-white transition-colors duration-500"
            >
              <span className="relative z-10">Discover Our Work</span>
              <div className="absolute inset-0 bg-luxury-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-0" />
              <span className="absolute inset-0 z-20 flex items-center justify-center text-luxury-black opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 uppercase tracking-widest text-xs">
                Discover Our Work
              </span>
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-4">
        <span className="text-[10px] tracking-[0.3em] uppercase text-luxury-white/60">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-full bg-luxury-white"
          />
        </div>
      </div>
    </section>
  );
}
