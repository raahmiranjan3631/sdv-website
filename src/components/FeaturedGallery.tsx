"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/config/site-content";

gsap.registerPlugin(ScrollTrigger);

const MotionImage = motion.create(Image);

type PortfolioItem = {
  id: number;
  src: string;
  alt: string;
  colSpan?: string;
  height?: string;
  isCarousel?: boolean;
  images?: string[];
};

export default function FeaturedGallery({ 
  showButton = true,
  portfolioData
}: { 
  showButton?: boolean;
  portfolioData?: PortfolioItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);
  
  const displayImages = (portfolioData || siteConfig.home.portfolio.items) as PortfolioItem[];

  const [carouselIndices, setCarouselIndices] = useState<Record<number, number>>({
    1: 0,
    4: 0
  });

  // Carousel timer
  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndices(prev => ({
        1: (prev[1] + 1) % (displayImages[0].images?.length || 1),
        4: (prev[4] + 1) % (displayImages[3].images?.length || 1)
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, [displayImages]);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    // Refresh ScrollTrigger after a short delay
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            once: true,
          },
        }
      );

      // Images staggered animation
      imagesRef.current.forEach((img) => {
        if (!img) return;
        gsap.fromTo(
          img,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.8,
            ease: "power4.out",
            scrollTrigger: {
              trigger: img,
              start: "top 95%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <section id="portfolio" ref={sectionRef} className="relative z-[2] py-24 md:py-32 px-4 md:px-8">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between">
          <h2 ref={titleRef} className="text-4xl md:text-6xl font-display font-light tracking-tight text-luxury-white">
            {siteConfig.home.portfolio.title} <span className="italic text-luxury-muted">{siteConfig.home.portfolio.italicWord}</span>
          </h2>
          <p className="mt-6 md:mt-0 max-w-sm text-sm text-luxury-muted leading-relaxed font-light">
            {siteConfig.home.portfolio.description}
          </p>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-8">
          {displayImages.map((image, i) => (
            <div
              key={image.id}
              ref={(el) => {
                imagesRef.current[i] = el;
              }}
              className={`${image.colSpan} ${image.height} ${image.isCarousel ? 'aspect-video' : 'aspect-[2/3]'} md:aspect-auto mb-12 md:mb-0 relative group overflow-hidden bg-luxury-gray rounded-sm border border-white/5 shadow-2xl`}
            >
              {/* Overlay Gradient */}
              <div className="absolute inset-0 z-10 transition-colors duration-700 bg-luxury-black/20 group-hover:bg-black/10 pointer-events-none" />

              {image.isCarousel ? (
                <AnimatePresence mode="wait">
                  <MotionImage
                    key={`${image.id}-${carouselIndices[image.id]}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    src={image.images![carouselIndices[image.id]]}
                    alt={image.alt}
                    width={1200}
                    height={800}
                    className="absolute inset-0 w-full h-full object-cover md:grayscale md:opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                    sizes="(max-width: 768px) 100vw, 66vw"
                  />
                </AnimatePresence>
              ) : (
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover object-center md:grayscale md:opacity-80 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              )}

              {/* Caption Overlay */}
              <div className="absolute bottom-0 left-0 p-8 z-20 translate-y-8 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-xs tracking-[0.2em] uppercase text-luxury-white mb-2 block drop-shadow-md">
                  {`0${image.id}`}
                </span>
                <h3 className="text-2xl md:text-3xl font-light text-luxury-white drop-shadow-lg">
                  {image.alt}
                </h3>
              </div>

              {/* Carousel Indicators */}
              {image.isCarousel && (
                <div className="absolute top-8 right-8 z-30 flex space-x-2">
                  {image.images!.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-0.5 transition-all duration-500 rounded-full ${idx === carouselIndices[image.id] ? 'w-6 bg-white' : 'w-2 bg-white/20'}`}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* View Gallery Button */}
        {showButton && (
          <div className="mt-16 text-center">
            <Link
              href="/portfolio"
              className="inline-block relative overflow-hidden group border border-white/20 px-10 py-4 uppercase tracking-widest text-xs hover:border-white transition-colors duration-500"
            >
              <span className="relative z-10 text-luxury-white group-hover:text-luxury-black transition-colors duration-500 delay-100">View Gallery</span>
              <div className="absolute inset-0 bg-luxury-white scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-0" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
