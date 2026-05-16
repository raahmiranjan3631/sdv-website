"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/config/site-content";

gsap.registerPlugin(ScrollTrigger);

const steps = siteConfig.home.process.steps;

interface ProcessProps {
  theme?: "light" | "dark";
}

export default function Process({ theme = "dark" }: ProcessProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Refresh ScrollTrigger after a short delay to ensure layout is settled
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    const ctx = gsap.context(() => {
      // Text reveal (Header)
      const revealTexts = headerRef.current?.querySelectorAll('.reveal-text');
      if (revealTexts) {
        gsap.fromTo(
          revealTexts,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.6,
            stagger: 0.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: headerRef.current, // Trigger specifically on the header
              start: "top 85%",
            },
          }
        );
      }

      // Line animation
      const line = sectionRef.current?.querySelector('.timeline-line');
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 2.2,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: line, // Trigger when the line itself is visible
              start: "top 85%",
            },
          }
        );
      }

      // Items animation
      itemsRef.current.forEach((item, i) => {
        if (!item) return;
        gsap.fromTo(
          item,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.4,
            delay: i * 0.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: item, // Trigger each item individually
              start: "top 90%",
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

  const isLight = theme === "light";

  return (
    <section 
      className={`relative z-[2] py-32 px-4 md:px-8 overflow-hidden transition-colors duration-500 ${
        isLight ? "text-luxury-black bg-transparent" : "text-luxury-white bg-luxury-black/20"
      }`} 
      ref={sectionRef}
    >
      <div className="max-w-[1400px] mx-auto">
        <div ref={headerRef} className="mb-24 md:w-1/3 overflow-hidden">
          <h2 className="reveal-text text-3xl md:text-5xl font-light tracking-tighter">
            {siteConfig.home.process.title} <span className={`italic ${isLight ? "text-luxury-black/40" : "text-luxury-muted"}`}>{siteConfig.home.process.italicWord}</span>
          </h2>
        </div>

        <div className="relative">
          {/* Horizontal Line */}
          <div className={`absolute top-8 left-0 w-full h-[1px] hidden md:block ${
            isLight ? "bg-black/10" : "bg-white/10"
          }`}>
            <div className={`timeline-line h-full origin-left ${
              isLight ? "bg-luxury-black" : "bg-luxury-white"
            }`} />
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-8">
            {steps.map((step, i) => (
              <div
                key={i}
                ref={(el) => {
                  itemsRef.current[i] = el;
                }}
                className="flex-1 relative"
              >
                {/* Node for desktop timeline */}
                <div className={`hidden md:block absolute top-8 left-0 w-3 h-3 rounded-full -translate-y-1/2 -translate-x-1 border-2 ${
                  isLight 
                    ? "bg-luxury-white border-luxury-black" 
                    : "bg-luxury-black border-luxury-white"
                }`} />
                
                <div className="md:pt-16">
                  <span className={`text-xs tracking-[0.2em] mb-4 block font-semibold ${
                    isLight ? "text-luxury-black/50" : "text-luxury-muted"
                  }`}>
                    {step.num}
                  </span>
                  <h3 className="text-xl font-light tracking-tight mb-4">
                    {step.title}
                  </h3>
                  <p className={`text-sm font-light leading-relaxed ${
                    isLight ? "text-luxury-black/60" : "text-luxury-white/60"
                  }`}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
