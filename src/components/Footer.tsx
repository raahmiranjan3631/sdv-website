"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site-content";

const normalizePath = (p: string) => {
  if (p === '/') return p;
  return p.endsWith('/') ? p.slice(0, -1) : p;
};

export default function Footer() {
  const marqueeText = `${siteConfig.brand.fullName.toUpperCase()} • `;
  const pathname = usePathname();
  const normalizedPathname = normalizePath(pathname);
  const isLightPage = ['/about', '/privacy', '/terms'].includes(normalizedPathname);

  return (
    <footer className={`relative z-[2] pt-20 pb-12 px-6 md:px-12 border-t overflow-hidden transition-colors duration-500 ${
      isLightPage 
        ? "text-luxury-black border-black/10 bg-transparent" 
        : "text-luxury-white border-white/10 bg-transparent"
    }`}>

      {/* Background Layer: Infinite Criss-Cross Marquee */}
      <div className="absolute inset-0 z-0 flex flex-col justify-center select-none pointer-events-none opacity-100 space-y-2 py-10">
        {/* Line 1: Moving Left */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-50%" }}
            transition={{
              duration: 45,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex text-[15vw] md:text-[10vw] font-display font-bold leading-none tracking-tighter"
          >
            <span className={`stroke-text ${isLightPage ? "text-luxury-black/5" : "text-luxury-white/5"}`}>{marqueeText.repeat(8)}</span>
            <span className={`stroke-text ${isLightPage ? "text-luxury-black/5" : "text-luxury-white/5"}`}>{marqueeText.repeat(8)}</span>
          </motion.div>
        </div>

        {/* Line 2: Moving Right */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div
            initial={{ x: "-50%" }}
            animate={{ x: 0 }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex text-[15vw] md:text-[10vw] font-display font-bold leading-none tracking-tighter"
          >
            <span className={`stroke-text ${isLightPage ? "text-luxury-black/5" : "text-luxury-white/5"}`}>{marqueeText.repeat(8)}</span>
            <span className={`stroke-text ${isLightPage ? "text-luxury-black/5" : "text-luxury-white/5"}`}>{marqueeText.repeat(8)}</span>
          </motion.div>
        </div>
      </div>

      {/* Foreground Layer: Main Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 mb-20">
          <div className="col-span-2">
            <h3 className="text-3xl font-light tracking-tighter mb-6">
              {siteConfig.brand.name}<span className={isLightPage ? "text-luxury-black/40" : "text-luxury-muted"}>{siteConfig.brand.suffix}</span>
            </h3>
            <p className={`max-w-sm font-light leading-relaxed ${isLightPage ? "text-luxury-black/60" : "text-luxury-muted"}`}>
              {siteConfig.brand.description}
            </p>
          </div>

          <div className="col-span-1">
            <h4 className="text-sm tracking-widest uppercase mb-6 font-semibold">Explore</h4>
            <ul className="space-y-4">
              {siteConfig.footer.exploreLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className={`${isLightPage ? "text-luxury-black/60 hover:text-luxury-black" : "text-luxury-muted hover:text-luxury-white"} transition-colors`}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="text-sm tracking-widest uppercase mb-6 font-semibold">Connect</h4>
            <ul className="space-y-4">
              <li><a href={siteConfig.contact.phones[0].link} className={`${isLightPage ? "text-luxury-black/60 hover:text-luxury-black" : "text-luxury-muted hover:text-luxury-white"} transition-colors`}>{siteConfig.contact.phones[0].number}</a></li>
              <li><a href={`mailto:${siteConfig.contact.email}`} className={`${isLightPage ? "text-luxury-black/60 hover:text-luxury-black" : "text-luxury-muted hover:text-luxury-white"} transition-colors`}>{siteConfig.contact.email}</a></li>
              <li><a href="/contact" className={`${isLightPage ? "text-luxury-black/60 hover:text-luxury-black" : "text-luxury-muted hover:text-luxury-white"} transition-colors`}>Contact Form</a></li>
            </ul>

            <div className="mt-8 flex items-center space-x-5">
              {/* Instagram */}
              <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className={`${isLightPage ? "text-luxury-black/60 hover:text-luxury-black" : "text-luxury-white/50 hover:text-luxury-white"} transition-all hover:scale-110`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              {/* Facebook */}
              <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className={`${isLightPage ? "text-luxury-black/60 hover:text-luxury-black" : "text-luxury-white/50 hover:text-luxury-white"} transition-all hover:scale-110`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              {/* YouTube */}
              <a href={siteConfig.socials.youtube} target="_blank" rel="noopener noreferrer" className={`${isLightPage ? "text-luxury-black/60 hover:text-luxury-black" : "text-luxury-white/50 hover:text-luxury-white"} transition-all hover:scale-110`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
              {/* WhatsApp (Chat Icon) */}
              <a href={siteConfig.socials.whatsapp} target="_blank" rel="noopener noreferrer" className={`${isLightPage ? "text-luxury-black/60 hover:text-luxury-black" : "text-luxury-white/50 hover:text-luxury-white"} transition-all hover:scale-110`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className={`max-w-7xl mx-auto mt-10 pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] tracking-[0.3em] uppercase font-medium border-t transition-colors duration-500 ${
          isLightPage ? "text-luxury-black/30 border-black/5" : "text-luxury-white/40 border-white/5"
        }`}>
          <p>&copy; {new Date().getFullYear()} {siteConfig.brand.fullName}. All rights reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="/privacy" className={`transition-colors ${isLightPage ? "hover:text-luxury-black" : "hover:text-luxury-white"}`}>Privacy Policy</a>
            <a href="/terms" className={`transition-colors ${isLightPage ? "hover:text-luxury-black" : "hover:text-luxury-white"}`}>Terms of Service</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .stroke-text {
          -webkit-text-stroke: 1px ${isLightPage ? "rgba(0, 0, 0, 0.1)" : "rgba(255, 255, 255, 0.1)"};
        }
      `}</style>
    </footer>
  );
}
