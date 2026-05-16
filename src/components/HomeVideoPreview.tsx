"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site-content";

gsap.registerPlugin(ScrollTrigger);

type YouTubeItem = {
  id: string;
  title: string;
  startTime?: number;
};

export default function HomeVideoPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  const videos = (siteConfig.videos.youtubeVideos as YouTubeItem[]).slice(0, 4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [activeVideo, setActiveVideo] = useState<{ id: string; title: string } | null>(null);

  const getYouTubeID = (url: string) => {
    if (!url.includes('http')) return url;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : url;
  };

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (activeVideo) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeVideo]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    const ctx = gsap.context(() => {
      const revealTexts = sectionRef.current?.querySelectorAll('.reveal-text');
      if (revealTexts && revealTexts.length > 0) {
        gsap.fromTo(revealTexts, { y: 50, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.6, stagger: 0.2, ease: "power4.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%" }
        });
      }

      if (carouselRef.current) {
        gsap.fromTo(carouselRef.current, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.5, ease: "power4.out",
          scrollTrigger: { trigger: carouselRef.current, start: "top 90%" }
        });
      }

      if (buttonRef.current) {
        gsap.fromTo(buttonRef.current, { y: 30, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1.4, ease: "power4.out",
          scrollTrigger: { trigger: buttonRef.current, start: "top 95%" }
        });
      }
    }, sectionRef);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, [videos]);

  const next = useCallback(() => {
    if (videos.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  }, [videos.length]);

  const prev = useCallback(() => {
    if (videos.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
  }, [videos.length]);

  // Auto-advance loop (The 5-second cinematic cycle)
  useEffect(() => {
    if (videos.length <= 1 || isHovered || activeVideo) return;
    const interval = setInterval(next, 7000); // 7s allows for loading + 5s of pure footage
    return () => clearInterval(interval);
  }, [next, videos.length, isHovered, activeVideo]);

  if (videos.length === 0) return null;

  const activeVideoId = getYouTubeID(videos[currentIndex].id);

  return (
    <section ref={sectionRef} className="relative z-[2] py-24 md:py-32 px-4 md:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between">
          <div className="overflow-hidden">
            <h2 className="reveal-text text-4xl md:text-6xl font-display font-light tracking-tight text-luxury-white">
              {siteConfig.videos.title} <span className="italic text-luxury-muted">{siteConfig.videos.italicWord}</span>
            </h2>
          </div>
          <div className="overflow-hidden">
            <p className="reveal-text mt-6 md:mt-0 max-w-sm text-sm text-luxury-muted leading-relaxed font-light">
              {siteConfig.videos.description}
            </p>
          </div>
        </div>

        {/* Video Carousel */}
        <div 
          ref={carouselRef} 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative aspect-video max-w-5xl mx-auto rounded-xl overflow-hidden border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] bg-black">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                {/* Muted Auto-playing Background Iframe with Cinematic Crop */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <div className="absolute inset-0 w-[115%] h-[115%] -top-[7.5%] -left-[7.5%] pointer-events-none">
                    <iframe
                      src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${activeVideoId}&start=${videos[currentIndex].startTime || 0}&modestbranding=1&rel=0&iv_load_policy=3&showinfo=0&disablekb=1`}
                      allow="autoplay; encrypted-media; fullscreen"
                      className="w-full h-full"
                    />
                  </div>
                </div>

                {/* Glass Overlay */}
                <div className="absolute inset-0 bg-black/10 transition-colors duration-700 group-hover:bg-transparent" />
                
                {/* Visual Status Tag */}
                <div className="absolute top-6 left-6 z-20 flex items-center space-x-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/80 font-semibold">Live Preview</span>
                </div>

                {/* Play Button (Opens Lightbox) */}
                <div className="absolute inset-0 flex items-center justify-center z-30">
                  <button
                    onClick={() => setActiveVideo({ id: activeVideoId, title: videos[currentIndex].title })}
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center hover:scale-110 hover:bg-white/20 transition-all duration-500 group shadow-2xl"
                  >
                    <Play size={32} fill="white" className="text-white ml-1 group-hover:scale-110 transition-transform" />
                  </button>
                </div>

                {/* Title overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 bg-gradient-to-t from-black via-black/40 to-transparent z-20">
                  <p className="text-luxury-white font-display text-2xl md:text-3xl font-light tracking-tight drop-shadow-2xl">
                    {videos[currentIndex].title}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          {videos.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-0 md:-left-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center hover:bg-white/15 hover:border-white/30 transition-all z-40 group shadow-xl"
              >
                <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={next}
                className="absolute right-0 md:-right-8 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center hover:bg-white/15 hover:border-white/30 transition-all z-40 group shadow-xl"
              >
                <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </>
          )}
        </div>

        {/* Indicators */}
        {videos.length > 1 && (
          <div className="flex justify-center space-x-4 mt-12">
            {videos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-0.5 transition-all duration-700 rounded-full ${
                  i === currentIndex ? "w-12 bg-luxury-white" : "w-4 bg-luxury-white/20"
                }`}
              />
            ))}
          </div>
        )}

        {/* Showcase Link */}
        <div ref={buttonRef} className="mt-16 text-center">
          <Link
            href="/videoshowcase"
            className="inline-block relative overflow-hidden group border border-white/10 px-12 py-5 uppercase tracking-widest text-[10px] hover:border-white/40 transition-colors duration-500"
          >
            <span className="relative z-10 text-luxury-white group-hover:text-luxury-black transition-colors duration-500 delay-100 font-semibold">
              Explore Full Video Library
            </span>
            <div className="absolute inset-0 bg-luxury-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-0" />
          </Link>
        </div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-6xl aspect-video rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(255,255,255,0.05)] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                allow="autoplay; fullscreen; encrypted-media"
                allowFullScreen
                className="w-full h-full"
              />
            </motion.div>
            
            {/* Close instruction */}
            <button 
              onClick={() => setActiveVideo(null)}
              className="absolute top-8 right-8 text-[10px] tracking-[0.3em] uppercase text-white/40 hover:text-white transition-colors"
            >
              Close Showcase [ESC]
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
