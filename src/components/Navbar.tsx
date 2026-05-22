"use client";

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { useLenis } from 'lenis/react';

// Pages that have a light (white) background at the top
const lightPages = ['/about', '/privacy', '/terms'];

const normalizePath = (p: string) => {
  if (p === '/') return p;
  return p.endsWith('/') ? p.slice(0, -1) : p;
};

import { siteConfig } from '@/config/site-content';

export default function Navbar() {
  const navLinks = siteConfig.footer.exploreLinks;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const pathname = usePathname();
  const normalizedPathname = normalizePath(pathname);
  const lenis = useLenis();

  // Watch for body overflow changes (overlays)
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const isLocked = document.body.style.overflow === 'hidden';
      setIsOverlayOpen(isLocked);
    });

    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });
    
    // Initial check
    setIsOverlayOpen(document.body.style.overflow === 'hidden');

    return () => observer.disconnect();
  }, []);

  // For the stable underline
  const [underlineProps, setUnderlineProps] = useState({ left: 0, width: 0, opacity: 0 });
  const navContainerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  // Scroll to top on route change
  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
      setScrolled(false);
    } else {
      window.scrollTo(0, 0);
      setScrolled(false);
    }
  }, [pathname, lenis]);

  // Update underline position
  useEffect(() => {
    // We add a small delay or use requestAnimationFrame to ensure the DOM has settled
    // after the 'scrolled' state changes the navbar dimensions
    const updateUnderline = () => {
      const activeIndex = navLinks.findIndex(link => normalizePath(link.href) === normalizedPathname);
      if (activeIndex !== -1 && linksRef.current[activeIndex] && navContainerRef.current) {
        const linkEl = linksRef.current[activeIndex];
        const containerRect = navContainerRef.current.getBoundingClientRect();
        const linkRect = linkEl!.getBoundingClientRect();

        setUnderlineProps({
          left: linkRect.left - containerRect.left,
          width: linkRect.width,
          opacity: 1
        });
      } else {
        setUnderlineProps(prev => ({ ...prev, opacity: 0 }));
      }
    };

    updateUnderline();
    // Re-calculate after the CSS transition finishes (500ms)
    const timeout = setTimeout(updateUnderline, 500);
    return () => clearTimeout(timeout);
  }, [pathname, scrolled]);

  const isLightPage = lightPages.includes(normalizedPathname);
  const useDarkText = isLightPage && !menuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isOverlayOpen ? -100 : 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 transition-all duration-500 ${menuOpen
          ? 'bg-transparent py-6'
          : scrolled
            ? isLightPage
              ? 'mx-4 md:mx-8 mt-3 rounded-2xl py-3.5 bg-white/70 backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
              : 'mx-4 md:mx-8 mt-3 rounded-2xl py-3.5 bg-white/[0.06] backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.3)]'
            : useDarkText
              ? 'bg-transparent py-6'
              : 'bg-gradient-to-b from-black/60 to-transparent py-6'
          }`}
      >
        <Link 
          href="/" 
          onClick={() => setMenuOpen(false)}
          className={`text-xl md:text-2xl font-semibold tracking-tighter uppercase z-50 relative transition-colors duration-500 ${useDarkText ? 'text-luxury-black' : 'text-luxury-white'}`}
        >
          {siteConfig.brand.name}<span className={`transition-colors duration-500 ${useDarkText ? 'text-luxury-black/50' : 'text-luxury-muted'}`}>{siteConfig.brand.suffix}</span>
        </Link>

        {/* Desktop Nav Links - Right aligned next to action area */}
        <div ref={navContainerRef} className="hidden lg:flex items-center space-x-10 ml-auto mr-12 relative">
          {navLinks.map((link, idx) => {
            const isActive = normalizedPathname === normalizePath(link.href);
            return (
              <Link
                key={link.name}
                ref={el => { linksRef.current[idx] = el; }}
                href={link.href}
                className={`text-[11px] tracking-[0.2em] uppercase relative transition-colors duration-300 ${isActive
                  ? useDarkText ? 'text-luxury-black font-semibold' : 'text-luxury-white font-semibold'
                  : useDarkText ? 'text-luxury-black/50 hover:text-luxury-black' : 'text-luxury-white/50 hover:text-luxury-white'
                  }`}
              >
                {link.name}
              </Link>
            );
          })}

          {/* Persistent Sliding Underline */}
          <motion.div
            animate={{
              left: underlineProps.left,
              width: underlineProps.width,
              opacity: underlineProps.opacity
            }}
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 30
            }}
            className={`absolute -bottom-1.5 h-[1.5px] ${useDarkText ? 'bg-luxury-black' : 'bg-luxury-white'}`}
          />
        </div>

        {/* Action Area: Inquire Button + Mobile Toggle */}
        <div className="flex items-center space-x-6 md:space-x-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:block"
          >
            <Link
              href="/contact"
              className={`px-5 md:px-7 py-2.5 text-[11px] md:text-xs tracking-widest uppercase rounded-sm transition-all duration-500 shadow-sm hover:shadow-lg ${useDarkText
                ? 'bg-luxury-black text-luxury-white hover:bg-luxury-black/90'
                : 'bg-luxury-white text-luxury-black hover:bg-luxury-beige'
                }`}
            >
              {siteConfig.home.cta.buttonText.split(' ')[0]}
            </Link>
          </motion.div>

          {/* Mobile Menu Toggle - Visible on screens smaller than lg */}
          <button
            className="lg:hidden z-50 relative p-1.5 focus:outline-none group"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className="flex flex-col space-y-1.5 items-end">
              <span
                className={`block h-[1.5px] transition-all duration-300 ${useDarkText && !menuOpen ? 'bg-luxury-black' : 'bg-luxury-white'
                  } ${menuOpen ? 'w-6 rotate-45 translate-y-[7.5px]' : 'w-8 group-hover:w-6'}`}
              />
              <span
                className={`block h-[1.5px] transition-all duration-300 ${useDarkText && !menuOpen ? 'bg-luxury-black' : 'bg-luxury-white'
                  } ${menuOpen ? 'opacity-0' : 'w-6'}`}
              />
              <span
                className={`block h-[1.5px] transition-all duration-300 ${useDarkText && !menuOpen ? 'bg-luxury-black' : 'bg-luxury-white'
                  } ${menuOpen ? 'w-6 -rotate-45 -translate-y-[7.5px]' : 'w-4 group-hover:w-8'}`}
              />
            </div>
          </button>
        </div>

      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-luxury-black flex items-center justify-center"
          >
            <div className="flex flex-col items-center justify-center space-y-10 w-full px-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-2xl md:text-3xl tracking-widest uppercase font-light text-luxury-white hover:text-luxury-muted transition-colors duration-300"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                className="px-10 py-4 bg-luxury-white text-luxury-black text-xs tracking-[0.3em] uppercase rounded-sm hover:bg-luxury-beige transition-colors duration-500"
                onClick={() => setMenuOpen(false)}
              >
                {siteConfig.home.cta.buttonText}
              </Link>

              {/* Social Links in Mobile Menu */}
              <div className="flex items-center space-x-8">
                <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-luxury-white/50 hover:text-luxury-white transition-all transform hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-luxury-white/50 hover:text-luxury-white transition-all transform hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href={siteConfig.socials.youtube} target="_blank" rel="noopener noreferrer" className="text-luxury-white/50 hover:text-luxury-white transition-all transform hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                </a>
                <a href={siteConfig.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="text-luxury-white/50 hover:text-luxury-white transition-all transform hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
