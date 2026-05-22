"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site-content";

const normalizePath = (p: string) => {
  if (p === '/') return p;
  return p.endsWith('/') ? p.slice(0, -1) : p;
};

export default function SocialSidebar() {
  const pathname = usePathname();
  const normalizedPathname = normalizePath(pathname);
  // Pages that are light themed
  const isLightPage = ['/about', '/privacy', '/terms'].includes(normalizedPathname);

  const socialLinks = [
    {
      name: "Instagram",
      href: siteConfig.socials.instagram,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
      )
    },
    {
      name: "Facebook",
      href: siteConfig.socials.facebook,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
      )
    },
    {
      name: "YouTube",
      href: siteConfig.socials.youtube,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
      )
    },
    {
      name: "WhatsApp",
      href: siteConfig.socials.whatsapp,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"></path>
        </svg>
      )
    }
  ];

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-[999] hidden xl:flex pointer-events-none">
      <div className={`flex flex-col items-center space-y-6 pointer-events-auto transition-all duration-500
        after:content-[''] after:w-[1px] after:h-20 after:mt-6 
        before:content-[''] before:w-[1px] before:h-20 before:mb-6 ${
          isLightPage 
            ? "after:bg-black/10 before:bg-black/10" 
            : "after:bg-white/20 before:bg-white/20"
        }`}>
        {socialLinks.map((link, idx) => (
          <motion.a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ 
              default: { delay: 0.8 + idx * 0.1, duration: 0.8 },
              scale: { duration: 0.2 },
              color: { duration: 0.2 }
            }}
            whileHover={{ 
              scale: 1.25, 
              color: isLightPage ? "#000000" : "#ffffff",
              transition: { duration: 0.15, ease: "easeOut" } 
            }}
            className={`p-2 flex items-center justify-center cursor-pointer transition-colors duration-500 ${
              isLightPage ? "text-luxury-black/30" : "text-luxury-white/40"
            }`}
            title={link.name}
          >
            {link.icon}
          </motion.a>
        ))}
      </div>
    </div>
  );
}
