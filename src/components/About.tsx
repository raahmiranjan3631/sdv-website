"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { siteConfig } from "@/config/site-content";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current || !imageRef.current) return;

    // Parallax image
    gsap.to(imageRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    // Text reveal
    const textLines = textRef.current.querySelectorAll('.reveal-text');
    gsap.fromTo(
      textLines,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.6,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-40 px-4 md:px-8 bg-transparent text-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">

        {/* Left Image */}
        <div className="w-full md:w-1/2 relative h-[60vh] md:h-[80vh] overflow-hidden rounded-sm">
          <img
            ref={imageRef}
            src="/about_page/SDV_about_page.png"
            alt="Studio Artist"
            className="absolute inset-0 w-full h-[120%] object-cover object-center grayscale-[50%] -top-[10%]"
          />
        </div>

        {/* Right Content */}
        <div ref={textRef} className="w-full md:w-1/2 flex flex-col justify-center">
          <div className="overflow-hidden mb-4">
            <span className="reveal-text block text-xs tracking-[0.3em] uppercase text-luxury-black/50 font-bold">
              The Studio
            </span>
          </div>

          <div className="overflow-hidden mb-10">
            <h2 className="reveal-text text-3xl md:text-4xl lg:text-5xl font-light tracking-tighter leading-snug">
              {siteConfig.about.title} <br />
              <span className="italic text-luxury-black/40">{siteConfig.about.italicWord}</span>
            </h2>
          </div>

          <div className="space-y-5 text-luxury-black/80 font-light leading-relaxed max-w-lg">
            <div className="overflow-hidden">
              <p className="reveal-text text-base">
                {siteConfig.about.storyDescription}
              </p>
            </div>
            <div className="overflow-hidden">
              <p className="reveal-text text-base text-luxury-black/60">
                {siteConfig.about.approachDescription}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
