"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { siteConfig } from "@/config/site-content";

gsap.registerPlugin(ScrollTrigger);

interface CTAProps {
  theme?: "light" | "dark";
}

export default function CTA({ theme = "dark" }: CTAProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    gsap.fromTo(
      textRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  const isLight = theme === "light";

  return (
    <section 
      id="contact" 
      ref={sectionRef} 
      className="relative z-[2] py-40 md:py-60 px-4 md:px-8 text-center overflow-hidden transition-colors duration-700 bg-transparent"
    >
      {!isLight && (
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-white to-luxury-black/0 h-32 pointer-events-none opacity-10" />
      )}

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <div ref={textRef}>
          <h2 className={`text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter mb-12 transition-colors duration-500 ${
            isLight ? "text-luxury-black" : "text-luxury-white"
          }`}>
            {siteConfig.home.cta.title} <span className={`italic block mt-4 font-display ${
              isLight ? "text-luxury-black/40" : "text-luxury-white/60"
            }`}>{siteConfig.home.cta.italicWord}.</span>
          </h2>
          
          <Link
            href="/contact"
            className={`inline-block relative overflow-hidden group border px-12 py-5 uppercase tracking-[0.3em] text-[10px] font-bold transition-all duration-500 ${
              isLight 
                ? "border-luxury-black text-luxury-black hover:border-luxury-black" 
                : "border-luxury-white text-luxury-white hover:border-luxury-white"
            }`}
          >
            <span className={`relative z-10 transition-colors duration-500 delay-100 ${
              isLight ? "group-hover:text-luxury-white" : "group-hover:text-luxury-black"
            }`}>
              {siteConfig.home.cta.buttonText}
            </span>
            <div className={`absolute inset-0 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-0 ${
              isLight ? "bg-luxury-black" : "bg-luxury-white"
            }`} />
          </Link>
        </div>
      </div>
    </section>
  );
}
